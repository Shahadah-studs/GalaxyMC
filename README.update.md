# API configuration

This project expects the following environment variables for the frontend and the API:

Frontend (.env.local)

NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=http://localhost:8000

API (api/.env)

DATABASE_URL=postgresql://user:pass@host:5432/galaxymc
SUPABASE_URL=https://your-supabase-url

# Notes
- When using Supabase Auth, the frontend uses supabase-js to sign up and sign in users; after sign up the frontend calls POST /profiles/ on the Python API using the user's access token for authentication.
- The Python API validates tokens by calling Supabase Auth `GET /auth/v1/user` endpoint.
