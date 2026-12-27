# OM Reels Studio

Mobile-first, local-first storyboard and prompt planner for vertical AI reels.

## Run
Open `index.html` in a modern browser on Android, desktop, or host this repository with GitHub Pages.

## Current MVP
- Story concept input and configurable reel length, genre, style, format, and character names
- Scene-by-scene storyboard and cinematic text-to-video prompts
- Character continuity notes
- Copy prompts and download a JSON production brief
- Responsive mobile interface; no account or API key required

## Important limitation
This MVP is a production planner, not a video-rendering engine. Actual AI video generation requires a video provider (such as Kling) and may consume provider credits. The browser app does not claim to generate video locally or provide unlimited free inference.

## Next development milestones
1. Add editable character reference sheets and reusable scene presets.
2. Add provider-backed generation through a secure server-side integration (never expose secret API keys in client-side code).
3. Add clip upload, timeline assembly, captions, audio, and MP4 export.
4. Add installable PWA support and offline project storage.
