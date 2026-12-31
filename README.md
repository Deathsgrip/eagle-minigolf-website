# Eagle! MiniGolf Architect — Promotional Website

A fast, zero-build static promotional site (`index.html` + `press.html`) showcasing all **4 live-switchable UI themes** matching the in-game presets: **Sunlit Editorial**, **Nordic Mist**, **Championship Pro**, and **Classic Clubhouse**.

## Preview Locally
- Double-click `index.html` or `press.html` directly in your browser (works over `file://` with no server or bundler needed).
- Jump straight to any theme with query parameters:
  - `index.html?theme=sunlit`
  - `index.html?theme=nordic`
  - `index.html?theme=championship`
  - `index.html?theme=clubhouse`

## Wire Up Steam, Discord & Links Later
Edit `site-config.js` and fill in `steamWishlistUrl`, `discordInviteUrl`, `pressEmail`, `trailerUrl`, and `socialLinks`. Empty links automatically show a friendly "Coming Soon" notification instead of dead 404s.

## Deploy (Free Static Hosting)
Upload the `D:\Godot\EagleWebsite` folder directly to **Cloudflare Pages**, **GitHub Pages**, or **Netlify** — no build command required, publish directory is `/`.
