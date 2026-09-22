# GalaxyMC

A no-configuration Minecraft community posting site for GitHub Pages.

## Features
- Browser-based signup and login
- Create posts
- React to posts
- Comment on posts
- View member profiles
- Static export for GitHub Pages

Accounts and content are stored in each visitor's browser with `localStorage`, so there is no Supabase, Python API, database, environment variable, or server setup. This is ideal for a simple personal/demo community; data is device-specific and is not shared between visitors.

Enable GitHub Pages at **Settings → Pages → GitHub Actions**. The included workflow builds and deploys the site automatically.
