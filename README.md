# GalaxyMC

A starter scaffold for the GalaxyMC hub (inspired by Bloxdify). This repository contains a Next.js + Tailwind CSS scaffold and Supabase client setup for authentication and data.

Setup

1. Install dependencies:

   npm install

2. Create a Supabase project and set the following environment variables in a local `.env.local` file:

   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

3. Run the dev server:

   npm run dev

What's included

- Next.js scaffold
- Tailwind CSS configuration
- Basic components: Navbar, Feed, Composer, Sidebar
- Supabase client helper (lib/supabaseClient.js)

Next steps

- Provide your logo and color preferences
- I will implement post saving, auth flows, and the feed UI on the feature/galaxymc-mvp branch.
