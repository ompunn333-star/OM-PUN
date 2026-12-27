# ComfyUI local creator workflow

ComfyUI is an open-source, node-graph AI creation engine. Official project: https://github.com/Comfy-Org/ComfyUI

## Download
- Desktop app (Windows/macOS): https://www.comfy.org/download
- Official repository and installation instructions: https://github.com/Comfy-Org/ComfyUI
- Workflow library: https://comfy.org/workflows

## What runs locally
ComfyUI can run local workflows for images, video, audio and 3D when the required model files and compatible hardware are installed. The core can run offline after downloads. Use the documented offline option to disable optional paid Comfy API nodes; partner/cloud nodes are not local/offline generation.

The official repository lists broad model support including Flux and Qwen Image for images, video workflows including WAN-family models and MiniMax H3 audio/video, MiniMax Music 3 for audio, and Hunyuan3D 2.1 for 3D. Availability depends on workflow nodes, model weights, licences and hardware. Some integrations are partner nodes and may call remote services rather than run locally.

## Hardware reality
The official project advertises asynchronous weight streaming that can make some large models usable on systems around 4 GB VRAM and 8 GB RAM. This is not a guarantee that every image, video, audio or 3D model will run well at that specification. Video and 3D workflows can be demanding; generation speed depends heavily on GPU, RAM, model size, quantisation and resolution.

## Start using it with OM Reels Studio
1. Create your idea, characters and scene prompts in OM Reels Studio.
2. Download the production brief JSON or copy the scene prompts.
3. Install ComfyUI Desktop on a compatible Windows/macOS computer.
4. Download a workflow template for the specific model you want from the official workflow library.
5. Download the model files required by that workflow and place them in the folders specified by the workflow/model instructions.
6. Open the workflow in ComfyUI, connect/load the model nodes, paste your prompt and queue a small test.
7. Repeat per scene, then assemble the resulting clips in an editor.

## Important cost and licence notes
- ComfyUI's core software is open source and can run locally without a monthly subscription.
- Model downloads, storage, electricity and capable hardware still have costs.
- Model weights have their own licences and may restrict commercial use or certain territories. Check each model's licence before downloading or publishing.
- ComfyUI can also connect to optional paid/hosted partner services. Keep those disabled if you want a local-only workflow.

## Integration status
The OM Reels Studio website currently provides a prompt and production-brief handoff to ComfyUI. It does not install ComfyUI on your computer, download multi-gigabyte model weights, or control your local GPU from this hosted website. A direct local connection would require ComfyUI to be running on the same computer and a separately configured local integration.

## Official references
- https://github.com/Comfy-Org/ComfyUI
- https://www.comfy.org/download
- https://docs.comfy.org/
- https://comfy.org/workflows
