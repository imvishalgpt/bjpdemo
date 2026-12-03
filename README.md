# Singla Demo – Digital Campaign Suite

Multi-page Vite site: `index.html` (3-service hub) and `mla-site.html` (campaign website).

## Edit content
- `src/config.js` – AI calling link, campaign PDF path, WhatsApp number
- `public/assets/` – `mla.png` (cutout), `campaign-app.pdf`, gallery photos
- `docs/campaign-app-features.html` – source of `campaign-app.pdf` (open in Chrome → Print → Save as PDF, background graphics on)

## Run locally
    npm install
    npm run dev

## Deploy (free)
**Vercel:** push to GitHub → vercel.com → Import → Deploy (settings auto-detected).
**Netlify:** build `npm run build`, publish dir `dist`.
Then add your custom domain in the host's dashboard.
