-- Supabase / Postgres schema for GalaxyMC
-- Run this in the Supabase SQL editor or any Postgres connected to the project.

-- Enable pgcrypto for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Profiles table linked to auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  username text UNIQUE NOT NULL,
  display_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

-- Posts table (schematics, mods, general posts)
CREATE TABLE IF NOT EXISTS public.posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author uuid REFERENCES public.profiles(id),
  title text,
  body text,
  category text,
  kind text,
  attachment_url text,
  created_at timestamptz DEFAULT now()
);

-- Row Level Security and policies (recommended when using Supabase Auth)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to insert/update their own profile
CREATE POLICY IF NOT EXISTS "profiles_insert_self" ON public.profiles
  FOR INSERT USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() = id);

CREATE POLICY IF NOT EXISTS "profiles_update_self" ON public.profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Allow authenticated users to insert posts where author = auth.uid()
CREATE POLICY IF NOT EXISTS "posts_insert_by_owner" ON public.posts
  FOR INSERT USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() = author);

-- Allow public read of posts
CREATE POLICY IF NOT EXISTS "posts_select_public" ON public.posts
  FOR SELECT USING (true);
