# Eagle! MiniGolf Architect — Promotional Website

A fast, zero-build static promotional site (`index.html` + `press.html`) showcasing all **4 live-switchable UI themes** matching the in-game presets: **Sunlit Editorial**, **Nordic Mist**, **Championship Pro**, and **Classic Clubhouse**.

## Preview Locally
- Double-click `index.html` or `press.html` directly in your browser (works over `file://` with no server or bundler needed).
- Jump straight to any theme with query parameters:
  - `index.html?theme=sunlit`
  - `index.html?theme=nordic`
  - `index.html?theme=championship`
  - `index.html?theme=clubhouse`

## Updating Blog Posts & Roadmap
Both pages pull from plain JavaScript data files (no build step, works offline over `file://` and live on GitHub Pages / Firebase Hosting):
- **Devlogs & News (`blog.html` + homepage "What's New"):** Edit `content/posts.js` (`window.EAGLE_CONTENT_POSTS` and `window.EAGLE_CONTENT_CHANGELOG`). Add a new object at the top to publish a post.
- **Public Roadmap (`roadmap.html`):** Edit `content/roadmap.js` (`window.EAGLE_ROADMAP`) to move cards between `shipped`, `in_progress`, `up_next`, and `exploring`.
- You can edit either file directly on GitHub.com and commit to `main` — GitHub Pages updates automatically in ~30 seconds.

## Wire Up Steam, Discord & Links Later
Edit `site-config.js` and fill in `steamWishlistUrl`, `discordInviteUrl`, `pressEmail`, `trailerUrl`, and `socialLinks`. Empty links automatically show a friendly "Coming Soon" notification instead of dead 404s.

## Deploy (Free Static Hosting)
Upload the `D:\Godot\EagleWebsite` folder directly to **Cloudflare Pages**, **GitHub Pages**, or **Netlify** — no build command required, publish directory is `/`.
