import os
from sqlmodel import create_engine, Session
from dotenv import load_dotenv

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL") or os.getenv("DATABASE_URL_LOCAL")

if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is not set. See api/.env.example")

# Example: postgresql://user:password@localhost:5432/galaxymc
engine = create_engine(DATABASE_URL, echo=False)

from contextlib import contextmanager

@contextmanager
def get_session():
    with Session(engine) as session:
        yield session
