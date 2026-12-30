# Tianzi Mountain • 天子山

Morning light reaches the sandstone pillars of Wulingyuan after rain. Mist drifts between Imperial Brush Peak and the wooded ridge at Helong.
The 60-second tour crosses the cable line and circles the peaks above the West Sea of Rocks.

![The brush peaks above the cloud sea](screenshots/pose_1.jpg)

## Views

| Cloud sea | Imperial Brush Peak |
|---|---|
| ![Pillars rising through mist](screenshots/pose_1.jpg) | ![The brush peaks from the east](screenshots/pose_2.jpg) |

| Helong Observation Deck | West Sea of Rocks |
|---|---|
| ![The railing on the ridge](screenshots/pose_3.jpg) | ![Stone pillars in the western basin](screenshots/pose_4.jpg) |

| Fairy Scattered Flowers | Tianzi cable car |
|---|---|
| ![The shelf below the crown](screenshots/pose_5.jpg) | ![The cable line above the valley](screenshots/pose_6.jpg) |

![Six views and six frames from the tour](screenshots/flythrough-strip.jpg)

## Run

Open [index.html](index.html) in Chrome or Edge with WebGPU enabled.
Select **Explore Tianzi Mountain**. This action starts the sound.
The file runs offline without a server or external assets.

| Control | Action |
|---|---|
| WASD | Move along the ridge or across the valley. |
| Mouse | Look around. Drag if the browser blocks pointer lock. |
| Left Shift | Travel faster. |
| Q, E or Space | Descend with Q. Rise with E or Space. |
| 1–6 | Select a view. This ends the tour. |
| F | Start or stop the 60-second tour. |
| Esc | Open the menu for views and quality. |
| M | Mute or restore the sound. |
| H | Show or hide the HUD. |
| Touch | Drag on the left to move. Drag on the right to look. Use the buttons for the menu, sound and tour. |
| B in dev.html | Measure the tour at the viewport resolution. |

## Quality

The engine selects a tier from the pointer type and device memory. The menu saves your selection and reloads the page.
A failed start or device loss lowers quality by one tier when possible.
The engine reduces resolution before it reduces the distance for plants and stones.

| Tier | Samples | Shadow map | Shaft steps | Scatter |
|---|---:|---:|---:|---:|
| High (LV 0) | 4 | 4096² | 34 | All |
| Medium (LV 1) | 4 | 2048² | 24 | Half |
| Low (LV 2) | 1 | 2048² | 12 | Quarter |

## Files and build

* [WorldSpec.md](WorldSpec.md) describes the light, terrain, landmarks and cameras.
* [VERIFY_REPORT.md](VERIFY_REPORT.md) records the tests and limitations.
* [screenshots](screenshots/) contains six views and the [tour strip](screenshots/flythrough-strip.jpg).
* [source/src](source/src/) contains the engine, world, shaders, audio and developer controls.
* [source/build.mjs](source/build.mjs) combines the modules and [template](source/template.html).
* [source](source/) also contains the Chromium configuration and test scripts.

Run these commands from the repository root with Node.js and npm.

```bash
npm --prefix tianzi-webgpu-world/source install --no-audit --no-fund
npm --prefix tianzi-webgpu-world/source run build:dev
npm --prefix tianzi-webgpu-world/source run build
```

The full build writes `index.html`, `readable.html` and `dev.html` in this directory.
Only the developer build includes the benchmark. The [report](VERIFY_REPORT.md) lists the test dependencies.
