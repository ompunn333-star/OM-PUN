# OM Reels Studio

A mobile-first, installable storyboard and AI video production planner for cinematic vertical reels.

## Run on Android
1. Enable GitHub Pages: **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
2. Open `https://ompunn333-star.github.io/OM-PUN/` in Chrome after Pages finishes publishing.
3. Use Chrome's menu → **Install app** or **Add to Home screen**.

## Included
- Story concept form and scene-by-scene cinematic prompt builder
- Character continuity notes and downloadable character bible
- Per-scene prompt copy and full production brief export
- Local project save, JSON import/export, and PWA offline shell
- Optional secure Kling 4.5 Preview API bridge (Cloudflare Worker)
- 480p draft default and explicit confirmation before paid generation

## Real video generation setup
The browser app does **not** store a Kling API key. To enable real generation:
1. Follow [worker/README.md](./worker/README.md) to deploy the Cloudflare Worker.
2. Store the Kling API key as a Worker secret named `KLING_API_KEY`; never commit it.
3. Set `APP_ACCESS_CODE` as a Worker secret and `APP_ORIGIN` as a Worker variable.
4. Paste the Worker URL and app access code into **Kling API settings** inside the app.

Kling video generation can consume paid API credits. The local storyboard and project tools do not require an API key. The app does not access a Kling account connected inside ChatGPT; the API bridge uses a separate Kling Developer API key.

## Limitations
This is an early personal-use build, not a finished commercial platform. It does not yet provide reference-image upload, automatic character-image generation, a multi-scene render queue, an editor timeline, voice/music generation, or final MP4 assembly. The Kling bridge submits and checks individual text-to-video tasks; generated video URLs should be saved promptly.

## Official docs
- [Kling API quick start](https://kling.ai/document-api/quickStart/userManual)
- [Kling 4.5 Preview text-to-video](https://kling.ai/document-api/api/video/4-5-preview)
- [Kling task status query](https://kling.ai/document-api/api/video/4-5-preview/text-to-video/query-text-to-video-single)

## Security
Never paste API keys into this chat or into frontend source code. If a key is ever committed, revoke it in the provider console and create a new one.
