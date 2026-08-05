# Deployment & setup for GalaxyMC

This document summarizes how to deploy the frontend (Next.js) and the Python API (FastAPI), plus how to configure Supabase for auth, storage, and the Postgres schema.

Overview
- Frontend: Next.js app in the repository root. Deploy to Vercel for easiest setup.
- Database/Auth/Storage: Supabase project (recommended).
- API: FastAPI service in /api. Deploy to Render, Railway, Fly, or any Docker host.

1) Supabase setup
- Create a Supabase project at https://app.supabase.com
- In Settings → API, copy the Project URL and anon/public keys.
- In Storage create a bucket named `uploads` (public if you want public file URLs, or private and use signed URLs).
- Open SQL editor and run `supabase/schema.sql` (creates profiles and posts tables and RLS policies).
- (Optional) Enable OAuth providers (Settings → Auth → Providers): Discord, Google. Configure client IDs/secrets there.

2) Environment variables
- Frontend (.env.local in project root or Vercel project settings):
  NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
  NEXT_PUBLIC_SUPABASE_ANON_KEY=public-anon-key
  NEXT_PUBLIC_API_URL=https://your-api-host (or http://localhost:8000 for local dev)

- API (api/.env on the host or service env):
  DATABASE_URL=postgresql://user:pass@host:5432/galaxymc (you can use the Supabase Postgres connection string)
  SUPABASE_URL=https://your-project.supabase.co
  ALLOWED_ORIGINS=https://your-frontend.com,https://vercel.app (optional)

3) Frontend deployment (Vercel recommended)
- Import this repo in Vercel.
- Set the env vars (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_API_URL) in the Vercel project settings.
- Deploy. The site will be served from Vercel.

4) API deployment (Render / Railway / Fly)
- Build a Docker image using api/Dockerfile or use the platform's Python environment.
- Set the env vars on the host (DATABASE_URL, SUPABASE_URL, ALLOWED_ORIGINS).
- Ensure the API host is accessible from your frontend (CORS allowed).

5) Local development
- Frontend:
  npm install
  cp .env.local.example .env.local
  set the NEXT_PUBLIC_ variables
  npm run dev

- API:
  cd api
  cp .env.example .env
  set DATABASE_URL and SUPABASE_URL
  python -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
  python -m create_db
  uvicorn api.main:app --reload --port 8000

6) Final security notes
- Keep SUPABASE_SERVICE_ROLE_KEY secret and only use it server-side if needed.
- Use RLS policies (provided) when using Supabase Postgres + Supabase Auth.
- Limit ALLOWED_ORIGINS to your frontend domains in the API CORS configuration.
