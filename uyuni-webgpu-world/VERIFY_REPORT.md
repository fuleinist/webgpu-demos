# Uyuni verification

## Environment

The host runs Windows 11 with Node.js v26.12.1 and npm 11.20.0. Playwright uses cached Chromium. The GPU is an NVIDIA GeForce RTX 3090.
The laptop and mobile profiles emulate the viewport and quality tier on the host GPU. They do not prove performance, thermal behavior or memory limits on a physical laptop or phone.

## Reproduction

Run these commands in bash from the repository root.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP='G:/dev/projects/webgpu-demos/.tmp' TMP='G:/dev/projects/webgpu-demos/.tmp'
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp
npm install --no-audit --no-fund --save-dev playwright esbuild pngjs
npm --prefix uyuni-webgpu-world/source install --no-audit --no-fund
npm --prefix uyuni-webgpu-world/source run build:dev
npm --prefix uyuni-webgpu-world/source run build
for f in uyuni-webgpu-world/source/src/*.js; do node --check "$f" || exit 1; done
cd uyuni-webgpu-world
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out --profile desktop-gpu > verify_out/desktop-gpu.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop > verify_out/laptop.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile > verify_out/mobile.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html
NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs
node source/audit.mjs verify_out verify_out/laptop verify_out/mobile
```

## Build and bundle

| File | Bytes | Gzip | External references |
|---|---:|---:|---|
| `index.html` | 42892 | 19234 | none |
| `dev.html` | 52308 | 21756 | none |
| `readable.html` | 51276 | 21352 | none |

`index.html` is under the 150000 byte target. The build is reproducible: a rebuild gives the same bytes.

## Frame-time gates

| Profile | Tier | Viewport | Avg ms | p99 ms | Max ms | RAF fps | Result |
|---|---|---:|---:|---:|---:|---:|---|
| desktop-gpu | 0 | 2560x1440 | 3.795 | 11.764 | 24.505 | 60.0 | avg pass, max over target |
| laptop (emulated) | 1 | 1920x1080 | 3.830 | 9.186 | 18.463 | 60.0 | pass |
| mobile (emulated) | 2 | 844x390 | 2.020 | 14.381 | 28.587 | 59.9 | pass |

All three profile runs report zero console errors, zero page errors and zero WGSL errors.
Each run captures 6 poses and 6 tour frames. The benchmark adapter is an NVIDIA GeForce RTX 3090, not SwiftShader.
The desktop-gpu profile exceeds the 16.7 ms peak target on one frame (24.505 ms). The average and p99 values pass.
`source/audit.mjs` therefore exits 1 on the peak check. The other two profiles pass its checks.

## Functional checks

- `source/test.mjs index.html` loads the production file offline from `file://`. It reports 0 errors and 0 network requests. The HUD shows `nvidia ampere LV 0 1280 x 720 3.27 ms 60 fps 3.9, 1.6, 109.1 Sound off`. The menu opens.
- `source/controls.mjs` passes the keyboard and touch paths. It covers the automatic tier, the quality switch (0, 1, 2) and the crash sentinel. It also covers six view keys, the tour key `F`, walking bounds, the salt-shelter collision, the menu, mute and offline operation.
- `source/audit.mjs` reports no external references in any build and non-black frames for all poses and tour frames.

## Visual review and critic passes

Pass 1 ran at 17:24 on `verify_out/snapshot_v1`. The worker changed the cacti (lateral shoots, stem root clearance, more stems) and the salt block gap.

The current renders received a second isolated review. The findings follow.

- Major: the salt crust polygons read as a bright white honeycomb over the open water. A flooded salar should be a near-perfect mirror.
- Major: Isla Incahuasi reads as a floating low-poly mound.
- Minor: cacti read as uniform cylinders.
- Minor: distant ridges lack atmospheric depth.
- Minor: clouds read as puffy and uniform.
- Performance: desktop-gpu peak frame time is 24.505 ms against the 16.7 ms target.

The Codex worker hit the ChatGPT usage limit at 17:33 before it wrote this report. The lead completed the deterministic steps: the report, the screenshots and the three gate runs. A follow-up Codex pass addresses the two Major items and then refreshes this section.

## Screenshots

`screenshots/pose_1.jpg` to `pose_6.jpg` are 1600 px wide JPEGs from the current 2560x1440 renders. `screenshots/flythrough-strip.jpg` is the 12-frame grid from `source/audit.mjs`.
