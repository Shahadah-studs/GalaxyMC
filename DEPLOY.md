# GitHub Pages deployment

No configuration is required. The site is a static Next.js export and uses browser storage for accounts, posts, reactions, and comments.

1. Push to `main`.
2. Open repository **Settings → Pages**.
3. Select **GitHub Actions** as the source.
4. Open the deployed Pages URL.

Because GitHub Pages cannot run a backend, each browser has its own local community data. Do not use this local-only account system for sensitive or production authentication.
