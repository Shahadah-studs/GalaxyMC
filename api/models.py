from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import uuid

class Profile(SQLModel, table=True):
    id: Optional[str] = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    username: str
    display_name: Optional[str] = None
    email: Optional[str] = None
    avatar_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Post(SQLModel, table=True):
    id: Optional[str] = Field(default_factory=lambda: str(uuid.uuid4()), primary_key=True)
    author_id: str = Field(index=True)
    title: Optional[str] = None
    body: Optional[str] = None
    category: Optional[str] = None
    kind: Optional[str] = Field(default="post")  # schematic, mod, post
    attachment_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
