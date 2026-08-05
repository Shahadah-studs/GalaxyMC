<!-- PR template for feature/galaxymc-mvp -->

## What I changed
- Implemented Next.js + Tailwind scaffold
- Added Supabase client integration and frontend auth pages
- Added FastAPI backend (api/) with profiles/posts endpoints and Supabase JWT validation
- Added uploads flow (Supabase Storage) wired to the Composer
- Added SQL schema and RLS policies for Supabase

## How to test locally
See DEPLOY.md — run frontend (npm run dev) and API (uvicorn api.main:app)

## TODO / follow-up before merging
- Add logo and final theme colors
- Enable OAuth providers in Supabase (Discord & Google recommended)
- Create Supabase `uploads` bucket and set public/private policy
- Set Vercel/host env vars before deploying
- Add production-level JWT verification (validate JWT locally using Supabase keys) if required

