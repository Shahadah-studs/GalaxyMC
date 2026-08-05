from fastapi import FastAPI, HTTPException, Depends
from typing import List, Optional
from sqlmodel import select
from .models import Profile, Post, SQLModel
from .database import engine, get_session

app = FastAPI(title="GalaxyMC API")

# create DB tables on startup if missing
@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/profiles/", response_model=Profile)
def create_profile(profile: Profile):
    with get_session() as session:
        # simple upsert by id or username
        if profile.id:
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
        # check unique username
        stmt = select(Profile).where(Profile.username == profile.username)
        existing = session.exec(stmt).first()
        if existing:
            raise HTTPException(status_code=400, detail="username already exists")
        session.add(profile)
        session.commit()
        session.refresh(profile)
        return profile

@app.post("/posts/", response_model=Post)
def create_post(post: Post):
    with get_session() as session:
        # Ensure author exists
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
