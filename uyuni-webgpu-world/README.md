# Uyuni • The flooded salar

A shallow mirror covers the salt flat at golden hour. Low wind ripples break the reflections of clouds, Tunupa and Isla Incahuasi.
The tour passes the salt works and circles the cactus slopes. The scene compresses distances between landmarks.

![The island and volcano at sunset](screenshots/pose_1.jpg)

## Views

| Sky mirror | Incahuasi |
|---|---|
| ![Sky mirror](screenshots/pose_1.jpg) | ![Incahuasi](screenshots/pose_2.jpg) |

| Salt works | Polygon shore |
|---|---|
| ![Salt shelter and cones](screenshots/pose_3.jpg) | ![Salt polygons on the shallow shelf](screenshots/pose_4.jpg) |

| Tunupa | Island flight |
|---|---|
| ![Tunupa beyond the mirror](screenshots/pose_5.jpg) | ![Flight above Isla Incahuasi](screenshots/pose_6.jpg) |

![Tour frames](screenshots/flythrough-strip.jpg)

## Run

Open [index.html](index.html) in Chrome or Edge with WebGPU enabled.
Select **Explore the salar**. This action also starts the procedural audio.
The file runs offline without a server, downloads or external libraries.

| Control | Action |
|---|---|
| WASD, mouse | Walk and look. Drag to look if pointer lock is unavailable. |
| Left Shift | Travel faster. |
| Q, E or Space | Descend with Q. Rise with E or Space. |
| 1–6 | Select a fixed view and leave the tour. |
| F | Start or stop the 60-second tour. |
| Esc | Open the menu to change the view or quality. |
| M, H | Switch sound or the performance display on or off. |
| Touch | Drag on the left to move. Drag on the right to look. Use the top buttons for the menu, sound and tour. |
| B in dev.html | Measure the tour at the viewport resolution. |

## Quality

The engine uses pointer type and device memory to select a tier. The menu saves an override and reloads the page.
A failed start or device loss reduces quality by one tier when possible.
The engine adjusts resolution first and then reduces the scatter distance.

| Tier | Samples | Shadow map | Ripple map | Shaft steps | Scatter |
|---|---:|---:|---:|---:|---:|
| High | 4 | 4096² | 512² | 34 | All |
| Medium | 4 | 2048² | 512² | 24 | Half |
| Low | 1 | 2048² | 256² | 12 | Quarter |

## Files and build

* [WorldSpec.md](WorldSpec.md) gives the scale, palette, landmarks and camera coordinates.
* [VERIFY_REPORT.md](VERIFY_REPORT.md) records tests and limitations.
* [screenshots](screenshots/) contains six views and the [tour strip](screenshots/flythrough-strip.jpg).
* [source/src](source/src/) contains the engine, world, shaders, sound and developer controls.
* [source/build.mjs](source/build.mjs) combines the modules and [template](source/template.html).
* [source](source/) also contains the Chromium configuration and test scripts.

Run these commands from the repository root with Node.js and npm.

```bash
npm --prefix uyuni-webgpu-world/source install --no-audit --no-fund
npm --prefix uyuni-webgpu-world/source run build:dev
npm --prefix uyuni-webgpu-world/source run build
```

The full build writes `index.html`, `readable.html` and `dev.html` in this directory.
Only the developer build includes the benchmark. The [report](VERIFY_REPORT.md) gives the extra test dependencies.
