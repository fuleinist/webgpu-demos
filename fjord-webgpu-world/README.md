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
| Top bar (`Menu`, `Sound`, `Weather`, `Time`, `Tune`) | In-scene controls on desktop and mobile |
| `1` - `6` | Fixed viewpoints |
| `T` | Cycle weather presets (Clear Alpine, Sunrise, Sunset, Fjord Mist, Rain, Blizzard) |
| `[` / `]` | Scrub time of day (05:00 – 21:00) |
| `G` | Toggle the live art-direction Tune drawer (releases pointer lock while open; clicking the canvas closes the drawer and re-locks) |
| `Esc` | Menu and quality switcher (Low / Medium / High) |
| `M` | Mute audio |
| `H` | Toggle HUD |

> **Combining time & weather:** Scrubbing the time slider or using `[` / `]` locks your custom time of day so switching between **Clear Alpine**, **Fjord Mist**, **Rain**, and **Blizzard** preserves it. Selecting **Sunrise** or **Sunset** jumps to that preset's solar time.

## Scene

- Steep glaciated fjord walls, reflective water with wind & raindrop ripples, volumetric low mist banks and snow peaks.
- Physically-based GGX microfacet lighting with Schlick Fresnel, 3-component alpine IBL (zenith sky, horizon wrap, opposite-wall sun bounce), energy-conserving multi-bounce cavity AO, 9-tap rotated Poisson PCF shadows with dynamic solar re-baking, and Rayleigh/Mie atmospheric scattering.
- Dynamic time of day (high-latitude solar arc) and 6 weather presets: **Clear Alpine**, **Sunrise** (rose-gold low sun), **Sunset** (copper low sun), **Fjord Mist**, **Rain** (wet-sheen surfaces, raindrop water rings, GPU instanced rain streaks), and **Blizzard** (GPU instanced snow flurries, fresh snow accumulation on cliffs, bridge and conifers, gale wind sway).
- Wooden suspension bridge: plank deck, towers, catenary main cables, hangers and handrails, walkable.
- Two three-tier waterfalls with rock sills, opaque cores, translucent sheets, spray and foam rings.
- Weather-reactive procedural Web Audio: wind, rain patter, blizzard howl, water, waterfall roar and timber creak.

## Device tiers

| Tier | Selection | Notes |
|---|---|---|
| High (`LV 0`) | Desktop GPU | Full scatter, MSAA, 2560x1440 target, 3200 weather pool (1600 active/mode) |
| Medium (`LV 1`) | Laptop / Apple Silicon | Half scatter, lower draw distance, 1800 weather pool (900 active/mode) |
| Low (`LV 2`) | Coarse pointer / low `deviceMemory` | Quarter scatter, reduced effects, 900 weather pool (450 active/mode) |

A `localStorage` crash sentinel steps down one tier if the previous load lost the device.

## Files

- `index.html` — self-contained single-file build.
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
