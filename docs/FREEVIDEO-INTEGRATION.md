# FreeVideo local engine integration

OM Reels Studio can prepare storyboards and prompts for [FlashML-org/FreeVideo](https://github.com/FlashML-org/FreeVideo), an open-source local AI video studio powered by MiniMax H3.

## What it is
- FreeVideo runs inference on a compatible computer; it is not a hosted API and does not make generation run on an Android phone.
- The upstream README describes Windows/Linux with NVIDIA RTX 30-series-or-newer GPUs, Apple-silicon Macs, and server/cloud GPUs. Its stated low-memory target is about 8 GB VRAM and 16 GB system RAM.
- Model downloads are large and require disk space. "No subscription" does not mean no hardware, electricity, storage, or download requirements.
- The repository code is Apache-2.0, while MiniMax H3 model weights have a separate community licence with territorial and acceptable-use restrictions. Read the current licence before use.

## Install
1. Open the official repository: https://github.com/FlashML-org/FreeVideo
2. Use its Releases page for the desktop launcher that matches your OS, or follow the official Linux setup instructions in its README.
3. Follow the launcher's setup flow and download/install the model packages when prompted.
4. Generate a short test clip in FreeVideo before attempting a full reel.

## Use with OM Reels Studio
1. Create your story and scenes in OM Reels Studio.
2. Export the production brief JSON or copy scene prompts.
3. On the computer running FreeVideo, use its Create view to generate shots. The upstream app supports prompt-per-line generation; its README documents a duration suffix such as [8s].
4. Download the generated clips, then assemble them in FreeVideo's Edit view or another editor.
5. Keep consistent character reference images and review the generated results scene by scene.

## Current integration boundary
This is a prompt/export workflow, not a direct API connection. FreeVideo is a separate desktop application and its documented interface is not exposed here as a stable public HTTP API. OM Reels Studio does not remotely install FreeVideo, control its local GPU, or submit jobs to it. A future direct connector would require a supported local API/agent interface and explicit user opt-in.

## Official source
- https://github.com/FlashML-org/FreeVideo
- https://github.com/FlashML-org/FreeVideo/releases
