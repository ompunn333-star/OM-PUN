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
- Local scene-image editor with preview, silent or soundtrack/voiceover-mixed WebM export
- Downloadable narration script and optional local audio track

## Free-first video workflow

The app includes links to public Wan 2.2 community demos for short image-to-video shots:
- [NiftyVid — Wan 2.2 image-to-video](https://igorcsis.github.io/nifty-vid/) (public demo; short clips, shared GPU queue, availability can change).
- [Fast Video Lab — Hugging Face](https://huggingface.co/spaces/aloka307/fast-video-lab) (community demo hub; quotas and availability depend on the upstream Spaces).

Inside the studio, generate a storyboard, choose a scene, copy its motion prompt, upload a matching still image to a public demo, generate the short clip, and download it. Reuse the same character reference image to help maintain consistency. The app does not automate these third-party websites or guarantee their uptime. Public demos may have queues, quotas, upload limits, or disappear. Never upload private or sensitive images to public demos.

Hugging Face Inference Providers are not assumed to be free: current text-to-video documentation requires available provider credits or a paid/purchased allowance. A free account alone does not mean unlimited free video generation. See [Hugging Face text-to-video docs](https://huggingface.co/docs/inference-providers/guides/text-to-video).

## Real video generation setup
The browser app does **not** store a Kling API key. To enable real generation:
1. Follow [worker/README.md](./worker/README.md) to deploy the Cloudflare Worker.
2. Store the Kling API key as a Worker secret named `KLING_API_KEY`; never commit it.
3. Set `APP_ACCESS_CODE` as a Worker secret and `APP_ORIGIN` as a Worker variable.
4. Paste the Worker URL and app access code into **Kling API settings** inside the app.

Kling video generation can consume paid API credits. The local storyboard and project tools do not require an API key. The app does not access a Kling account connected inside ChatGPT; the API bridge uses a separate Kling Developer API key.

## Limitations
This is an early personal-use build, not a finished commercial platform. It does not yet provide automatic character-image generation, a multi-scene render queue, a full editor timeline, recorded voice/music, or final MP4 assembly. The local editor exports WebM from scene stills, with an optional locally mixed audio track; it does not generate character art or animate characters. The 2D cartoon preset writes prompts but does not automatically draw or animate a complete cartoon. The Kling bridge submits and checks individual text-to-video tasks; generated video URLs should be saved promptly.

## Official docs
- [Kling API quick start](https://kling.ai/document-api/quickStart/userManual)
- [Kling 4.5 Preview text-to-video](https://kling.ai/document-api/api/video/4-5-preview)
- [Kling task status query](https://kling.ai/document-api/api/video/4-5-preview/text-to-video/query-text-to-video-single)

## Security
Never paste API keys into this chat or into frontend source code. If a key is ever committed, revoke it in the provider console and create a new one.


## FreeVideo — local MiniMax H3 option

OM Reels Studio now includes a FreeVideo workflow panel and setup guide for [FlashML-org/FreeVideo](https://github.com/FlashML-org/FreeVideo). FreeVideo is an open-source local AI video studio, not a hosted API. Its upstream README describes compatible Windows/Linux NVIDIA systems and Apple-silicon Macs, with a low-memory target around 8 GB VRAM and 16 GB RAM. This is a computer workflow, not Android-native generation.

Use OM Reels Studio to create and export your scene prompts, then generate the shots in FreeVideo on the compatible computer and assemble them in its Edit view. The website currently provides prompt/export handoff only; it does not remotely control FreeVideo or submit local generation jobs.

Important: the application code is Apache-2.0, but the MiniMax H3 model weights have a separate community licence and restrictions. No subscription does not remove hardware, storage, download, electricity or licence requirements. Read [the integration guide](./docs/FREEVIDEO-INTEGRATION.md) and the upstream licence before use.



## ComfyUI — local AI creator workflow

The studio includes a ComfyUI handoff panel with official download/workflow links, scene-prompt copying and a ComfyUI production-brief export. ComfyUI is an open-source node-graph engine for local image, video, audio and 3D workflows. Install the official desktop app from https://www.comfy.org/download and see [the local workflow guide](./docs/COMFYUI-LOCAL-WORKFLOW.md).

The ComfyUI project advertises asynchronous weight streaming that can make some large models usable around 4 GB VRAM + 8 GB RAM; this is not a guarantee that every model or high-resolution video workflow will run well at that specification. Model downloads, disk space and suitable hardware are still required. The core can run offline after downloads, but optional partner/API nodes may use hosted services and should be disabled for a local-only workflow. Check individual model licences and whether their workflow is truly local.

