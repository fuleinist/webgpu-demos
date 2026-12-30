# Tianzi Mountain • 天子山

Switch between Summer and Winter above the sandstone pillars of Wulingyuan.
Warm light reaches the green canopy in Summer. Winter brings mist, snow on ledges and branches, and wind-driven flurries.
The 60-second tour crosses the cable line and circles the peaks above the West Sea of Rocks.

Rock grain, bedding and joints follow the cliff faces. Damp areas darken and reflect light.
Timber planks and steel posts line the deck. Cabin windows reflect the sky as the cars follow the sag of the cables.
The shader combines direct sun, diffuse sky light and ground bounce. Mist scatters the light between peaks.

## Views

| Summer | Winter |
|---|---|
| ![Cloud sea in Summer](screenshots/pose_1.jpg) | ![Cloud sea in Winter](screenshots/winter_1.jpg) |
| ![Imperial Brush Peak in Summer](screenshots/pose_2.jpg) | ![Imperial Brush Peak in Winter](screenshots/winter_2.jpg) |
| ![Helong Observation Deck in Summer](screenshots/pose_3.jpg) | ![Helong Observation Deck in Winter](screenshots/winter_3.jpg) |
| ![West Sea of Rocks in Summer](screenshots/pose_4.jpg) | ![West Sea of Rocks in Winter](screenshots/winter_4.jpg) |
| ![Fairy Scattered Flowers in Summer](screenshots/pose_5.jpg) | ![Fairy Scattered Flowers in Winter](screenshots/winter_5.jpg) |
| ![Tianzi cable car in Summer](screenshots/pose_6.jpg) | ![Tianzi cable car in Winter](screenshots/winter_6.jpg) |
| ![Summer views and tour](screenshots/flythrough-strip.jpg) | ![Winter views and tour](screenshots/winter-flythrough-strip.jpg) |

## Run

Open [index.html](index.html) in Chrome or Edge with WebGPU enabled.
Select **Summer** or **Winter**. The first visit starts in Summer. The browser saves the season when local storage is available.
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
| Esc | Open the menu for views, season and quality. |
| V | Switch between Summer and Winter without a reload. |
| M | Mute or restore the sound. |
| H | Show or hide the HUD with the active season. |
| Touch | Drag on the left to move. Drag on the right to look. Use the buttons for the menu, sound and tour. |
| B in dev.html | Measure the tour at the viewport resolution. |

## Quality

The engine selects a tier from the pointer type and device memory. A quality change saves the tier and reloads the page.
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
* [screenshots](screenshots/) contains the views and tour strips for both seasons.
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
