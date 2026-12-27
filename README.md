# OM Reels Studio

A mobile-first, installable storyboard and prompt planner for cinematic vertical AI reels.

## Run on Android
1. Open the repository's GitHub Pages site in Chrome.
2. Open Chrome's menu and choose **Install app** or **Add to Home screen**.
3. Launch OM Reels Studio from your home screen.

## Enable GitHub Pages
In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. Wait for GitHub Pages to publish the site.

## Current MVP
- Story concept and configurable reel length, genre, visual style, aspect ratio, and character names
- Scene-by-scene storyboard and cinematic text-to-video prompts
- Character continuity notes for recurring characters
- Copy individual prompts or all scene prompts
- Download a JSON production brief
- Installable PWA with a basic offline app shell
- Responsive mobile interface; no account or API key required for the planner

## Important limitation
This is currently a production planner, not a video-rendering engine. Actual AI video generation requires a video provider such as Kling and may consume provider credits. The website cannot directly access a Kling account connected inside ChatGPT. Do not put provider API secrets in browser JavaScript or commit them to this repository.

## Roadmap
1. Character reference-sheet generation and reusable character bible.
2. Secure server-side provider adapter for AI image/video generation, using official provider APIs and server-side secrets.
3. Scene job queue, progress tracking, and asset library.
4. Clip timeline, captions, voiceover, music/SFX, and MP4 export.
5. Android-friendly project storage and offline improvements.
