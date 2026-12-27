# OM Reels Studio — Secure Kling bridge

This optional Cloudflare Worker keeps the Kling API key out of the public GitHub Pages app.

## Important cost and security notes
- Creating a Kling task can consume paid API credits. The app defaults to **480p draft**; 1080p costs more.
- The worker requires an app access code before it will proxy requests.
- Never put your Kling API key in `index.html`, `studio.js`, GitHub source files, screenshots, or chat.
- Do not expose the worker URL/access code publicly. Rotate the access code if shared.
- This is a personal-use starter bridge, not a public multi-user service. It does not implement per-user accounts or billing limits.

## Deploy
1. Create a free Cloudflare account and install Wrangler on a computer, or use the Cloudflare dashboard's Workers editor.
2. Create a Worker named `om-reels-api` and paste `worker.js`.
3. Add these Worker secrets:
   - `KLING_API_KEY`: your key from https://kling.ai/dev/api-key
   - `APP_ACCESS_CODE`: create a long random password used only by your app
4. Add this Worker variable:
   - `APP_ORIGIN`: `https://ompunn333-star.github.io`
5. Deploy. Your worker URL will look like `https://om-reels-api.<your-subdomain>.workers.dev`.
6. In OM Reels Studio, open **Kling API settings**, paste that Worker URL and your app access code, and save.

## Endpoints
- `POST /api/video` — submits a Kling 4.5 Preview text-to-video task.
- `GET /api/video/:taskId` — checks task status and returns the video URL when ready.

The app sends a 5-second 480p draft by default. You can choose a longer duration or 1080p, but those options may cost more. Review Kling's live pricing before generating.

## Official references
- Quick start / API key setup: https://kling.ai/document-api/quickStart/userManual
- Kling 4.5 Preview text-to-video: https://kling.ai/document-api/api/video/4-5-preview
- Query task by ID: https://kling.ai/document-api/api/video/4-5-preview/text-to-video/query-text-to-video-single
