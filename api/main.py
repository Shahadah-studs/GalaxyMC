from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from sqlmodel import select
from .models import Profile, Post, SQLModel
from .database import engine, get_session
import os
import httpx

SUPABASE_URL = os.getenv('SUPABASE_URL')
ALLOWED_ORIGINS = os.getenv('ALLOWED_ORIGINS')

app = FastAPI(title="GalaxyMC API")

# CORS
origins = []
if ALLOWED_ORIGINS:
    origins = [o.strip() for o in ALLOWED_ORIGINS.split(',') if o.strip()]
else:
    origins = ['http://localhost:3000']

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# create DB tables on startup if missing
@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

@app.get("/health")
def health():
    return {"status": "ok"}

async def get_current_user(authorization: Optional[str] = Header(None)):
    # Expect Authorization: Bearer <token>
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Authorization header")
    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != 'bearer':
        raise HTTPException(status_code=401, detail="Invalid Authorization header")
    token = parts[1]
    if not SUPABASE_URL:
        raise HTTPException(status_code=500, detail="SUPABASE_URL not configured on server")
    # Call Supabase auth user endpoint
    async with httpx.AsyncClient() as client:
        resp = await client.get(f"{SUPABASE_URL}/auth/v1/user", headers={"Authorization": f"Bearer {token}"})
    if resp.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = resp.json()
    if 'id' not in user:
        raise HTTPException(status_code=401, detail="Invalid token payload")
    return user

@app.post("/profiles/", response_model=Profile)
async def create_profile(profile: Profile, user: dict = Depends(get_current_user)):
    profile.id = user['id']
    with get_session() as session:
        existing = session.get(Profile, profile.id)
        if existing:
            existing.username = profile.username
            existing.display_name = profile.display_name
            existing.email = profile.email
            existing.avatar_url = profile.avatar_url
            session.add(existing)
            session.commit()
            session.refresh(existing)
            return existing
        stmt = select(Profile).where(Profile.username == profile.username)
        found = session.exec(stmt).first()
        if found:
            raise HTTPException(status_code=400, detail="username already exists")
        session.add(profile)
        session.commit()
        session.refresh(profile)
        return profile

@app.post("/posts/", response_model=Post)
async def create_post(post: Post, user: dict = Depends(get_current_user)):
    post.author_id = user['id']
    with get_session() as session:
        author = session.get(Profile, post.author_id)
        if not author:
            raise HTTPException(status_code=400, detail="author not found; create profile first")
        session.add(post)
        session.commit()
        session.refresh(post)
        return post

@app.get("/posts/", response_model=List[Post])
def list_posts(author_id: Optional[str] = None, kind: Optional[str] = None, limit: int = 50):
    with get_session() as session:
        stmt = select(Post)
        if author_id:
            stmt = stmt.where(Post.author_id == author_id)
        if kind:
            stmt = stmt.where(Post.kind == kind)
        stmt = stmt.order_by(Post.created_at.desc()).limit(limit)
        results = session.exec(stmt).all()
        return results
