# fjord-webgpu-world

Skarv — the hanging valley. A misty alpine fjord with a wooden suspension bridge and two cascading waterfalls, rendered by a raw WebGPU + WGSL procedural engine in one self-contained HTML file.

![The crossing](screenshots/pose_1.jpg)

## Run

Open [index.html](index.html) in Chrome or Edge with WebGPU enabled. The file makes no network request: all geometry, textures and audio are generated at load time.

## Controls

| Input | Action |
|---|---|
| `W` `A` `S` `D` + mouse | Walk and look (pointer lock) |
| Touch drag + on-screen stick | Walk and look (mobile) |
| `1` - `6` | Fixed viewpoints |
| `Esc` | Menu and quality switcher (Low / Medium / High) |
| `M` | Mute audio |
| `H` | Toggle HUD |

## Scene

- Steep glaciated fjord walls, reflective water with wind ripples, low mist banks and snow peaks.
- Wooden suspension bridge: plank deck, towers, catenary main cables, hangers and handrails, walkable.
- Two three-tier waterfalls with rock sills, opaque cores, translucent sheets, spray and foam rings.
- Procedural Web Audio: wind, water, waterfall roar and timber creak.

## Device tiers

| Tier | Selection | Notes |
|---|---|---|
| High (`LV 0`) | Desktop GPU | Full scatter, MSAA, 2560x1440 target |
| Medium (`LV 1`) | Laptop / Apple Silicon | Half scatter, lower draw distance |
| Low (`LV 2`) | Coarse pointer / low `deviceMemory` | Quarter scatter, reduced effects |

A `localStorage` crash sentinel steps down one tier if the previous load lost the device.

## Files

- `index.html` — production build (single file, minified).
- `source/` — modules: `quality.js`, `math.js`, `shaders.js`, `world.js`, `main.js`, `audio.js`, `dev.js`, plus `build.mjs` and `template.html`.
- `WorldSpec.md` — palettes, terrain primitives, landmarks, camera poses and tour spline.
- `VERIFY_REPORT.md` — benchmark results, critic history and bundle sizes.
- `screenshots/` — six fixed poses and the 60-second fly-through strip.

## Rebuild

```bash
cd source
npm install
npm run build        # writes ../index.html and ../readable.html
npm run build:dev    # writes ../dev.html for verification
```
