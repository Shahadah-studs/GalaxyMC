# GalaxyMC Python API

This directory contains a small FastAPI service that provides a simple database-backed API for Profiles and Posts (schematics, mods, general posts).

Quickstart (local)

1. Copy the example env file and set DATABASE_URL to your Postgres connection string (recommended: a Supabase Postgres URL):

   cp api/.env.example api/.env
   # edit api/.env and set DATABASE_URL

2. Create a virtual environment and install dependencies:

   python -m venv .venv
   source .venv/bin/activate
   pip install -r api/requirements.txt

3. Create DB tables:

   python -m api.create_db

4. Run the server:

   uvicorn api.main:app --reload --port 8000

Endpoints
- GET /health — service health check
- POST /profiles/ — create or update a profile (body: Profile JSON)
- POST /posts/ — create a post (body: Post JSON)
- GET /posts/ — list posts; supports query params author_id, kind, limit

Notes & Security
- This example does not implement authentication. In production, secure endpoints (JWT or integrate with Supabase Auth) and validate requests.
- You can point DATABASE_URL to your Supabase Postgres DB; ensure RLS and policies are configured appropriately if using Supabase Auth.
