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

### uyuni-webgpu-world

At golden hour, a thin sheet of water reflects Isla Incahuasi, Tunupa volcano and the clouds above Salar de Uyuni.
Walk across the salt polygons or follow the 60-second flight over the island.

![Isla Incahuasi and Tunupa reflected in the flooded salar](uyuni-webgpu-world/screenshots/pose_1.jpg)

- **Run** · Open [uyuni-webgpu-world/index.html](uyuni-webgpu-world/index.html) in Chrome or Edge with WebGPU enabled.
- **Controls** · Use `WASD` and the mouse or drag on a touch screen. Press `1`–`6` for views or `F` for the tour.
  Press `Esc` for the menu and quality selector. Use `M` for sound and `H` for the HUD.
- **Docs** · [Project README](uyuni-webgpu-world/README.md) · [WorldSpec](uyuni-webgpu-world/WorldSpec.md) · [Verification report](uyuni-webgpu-world/VERIFY_REPORT.md)
- **More views** · [Screenshots](uyuni-webgpu-world/screenshots/)

| pose_2 | pose_3 |
|---|---|
| ![Columnar cacti on Incahuasi](uyuni-webgpu-world/screenshots/pose_2.jpg) | ![Salt shelter and cones](uyuni-webgpu-world/screenshots/pose_3.jpg) |

| pose_4 | pose_5 |
|---|---|
| ![Salt polygons on the shallow shelf](uyuni-webgpu-world/screenshots/pose_4.jpg) | ![Tunupa beyond the mirror](uyuni-webgpu-world/screenshots/pose_5.jpg) |

| pose_6 | tour |
|---|---|
| ![Flight above Isla Incahuasi](uyuni-webgpu-world/screenshots/pose_6.jpg) | ![Tour frames](uyuni-webgpu-world/screenshots/flythrough-strip.jpg) |

### tianzi-webgpu-world

Explore Tianzi Mountain (天子山) in Zhangjiajie in Summer or Winter.
Watch mist drift between the sandstone cliffs. Snow settles on the pines and the Helong deck in Winter.

![Sandstone pillars above the cloud sea at Tianzi Mountain](tianzi-webgpu-world/screenshots/pose_1.jpg)

- **Run** · Open [tianzi-webgpu-world/index.html](tianzi-webgpu-world/index.html) in Chrome or Edge with WebGPU enabled.
- **Controls** · Use `WASD` and the mouse or drag on a touch screen. Press `1`–`6` for views or `F` for the tour.
  Press `V` to change the season. Press `Esc` for views, quality and season. Use `M` for sound and `H` for the HUD.
- **Docs** · [Project README](tianzi-webgpu-world/README.md) · [WorldSpec](tianzi-webgpu-world/WorldSpec.md) · [Verification report](tianzi-webgpu-world/VERIFY_REPORT.md)
- **More views** · [Screenshots](tianzi-webgpu-world/screenshots/)

| pose_2 | pose_3 |
|---|---|
| ![Imperial Brush Peak](tianzi-webgpu-world/screenshots/pose_2.jpg) | ![Helong Observation Deck](tianzi-webgpu-world/screenshots/pose_3.jpg) |

| pose_4 | pose_5 |
|---|---|
| ![West Sea of Rocks](tianzi-webgpu-world/screenshots/pose_4.jpg) | ![Fairy Scattered Flowers](tianzi-webgpu-world/screenshots/pose_5.jpg) |

| pose_6 | tour |
|---|---|
| ![Tianzi cable car](tianzi-webgpu-world/screenshots/pose_6.jpg) | ![Views and tour frames](tianzi-webgpu-world/screenshots/flythrough-strip.jpg) |

| Winter · Cloud sea | Winter · Imperial Brush Peak |
|---|---|
| ![Snow on the pillars](tianzi-webgpu-world/screenshots/winter_1.jpg) | ![Brush peaks in mist](tianzi-webgpu-world/screenshots/winter_2.jpg) |

| Winter · Helong Observation Deck | Winter · West Sea of Rocks |
|---|---|
| ![Helong deck in Winter](tianzi-webgpu-world/screenshots/winter_3.jpg) | ![West Sea of Rocks in Winter](tianzi-webgpu-world/screenshots/winter_4.jpg) |

| Winter · Fairy Scattered Flowers | Winter · Tianzi cable car |
|---|---|
| ![Fairy Scattered Flowers in Winter](tianzi-webgpu-world/screenshots/winter_5.jpg) | ![Cable car in Winter](tianzi-webgpu-world/screenshots/winter_6.jpg) |

![Winter views and tour](tianzi-webgpu-world/screenshots/winter-flythrough-strip.jpg)

## Requirements

- A WebGPU browser: Chrome 113+ or Edge 113+ on desktop, Chrome on Android. Safari and Firefox may need a flag.
- A GPU with WebGPU support. The world picks the quality tier from `pointer:coarse` and `navigator.deviceMemory`, and steps down a tier after a crash.
