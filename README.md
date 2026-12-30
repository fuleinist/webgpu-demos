# webgpu-demos

Procedural 3D worlds in a single HTML file. Each demo uses raw WebGPU and WGSL with zero external assets, so it runs offline from `file://`.

## Demos

### fjord-webgpu-world

Misty alpine fjord with a wooden suspension bridge and two cascading waterfalls. Built by a procedural SDF terrain engine, tiered for desktop GPU, laptop and mobile.

![Misty alpine fjord with suspension bridge and waterfalls](fjord-webgpu-world/screenshots/pose_1.jpg)

- **Run:** open [fjord-webgpu-world/index.html](fjord-webgpu-world/index.html) in Chrome or Edge (WebGPU enabled).
- **Controls:** `WASD` + mouse (pointer lock) or touch to walk, `1`-`6` fixed viewpoints, `Esc` menu, `M` mute, `H` HUD, quality switcher (Low / Medium / High).
- **Docs:** [project README](fjord-webgpu-world/README.md) · [WorldSpec](fjord-webgpu-world/WorldSpec.md) · [verification report](fjord-webgpu-world/VERIFY_REPORT.md)
- **More views:** [screenshots/](fjord-webgpu-world/screenshots/)

| pose_2 | pose_3 |
|---|---|
| ![deck view](fjord-webgpu-world/screenshots/pose_2.jpg) | ![waterfall](fjord-webgpu-world/screenshots/pose_3.jpg) |

## Requirements

- A WebGPU browser: Chrome 113+ or Edge 113+ on desktop, Chrome on Android. Safari and Firefox may need a flag.
- A GPU with WebGPU support. The world picks the quality tier from `pointer:coarse` and `navigator.deviceMemory`, and steps down a tier after a crash.
