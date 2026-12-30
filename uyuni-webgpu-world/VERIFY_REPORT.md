# Uyuni verification

## Environment

The Windows 11 host runs Node.js v26.12.1 and npm 11.20.0. Playwright uses cached Chromium with ANGLE D3D11.
All three profiles used the NVIDIA GeForce RTX 3090. The laptop and mobile profiles emulate viewports and quality tiers on that GPU.
These measurements do not establish performance or memory limits on a physical laptop or phone.

## Visual review

The first review found cloud stripes, rounded rocks and repetitive cacti.
The earlier fix changed cloud sampling, rock surfaces, cactus shoots, root clearance and salt block joints.
This pass left `verify_out/snapshot_v1` intact.

The supplied follow-up review listed no Critical defects and two Major defects.
I made one fix pass and kept the camera paths, seeds, tiers and WorldSpec unchanged.

| Severity | Finding | Change |
|---|---|---|
| Major | A white grid covered the open water. | The shader now restricts salt to the shallow shelf, salt works and island fringe. Open water skips the salt texture reads. |
| Major | Incahuasi resembled a floating mound. | Lower rock centres, submerged spurs and an uneven crest break the outline. Darker volcanic rock meets the water along a wet edge. |
| Minor | Cacti looked alike. | Seeded variations change stem height. Rib shading fades with distance. |
| Minor | The ridges lacked depth. | Haze now increases with distance and decreases with height. |
| Minor | The desktop peak exceeded 16.7 ms. | The shader skips crust calculations on open water. The peak still exceeds the limit. |

The island mask samples the same terrain field that defines the visible rocks and collision surface.
The engine builds it once at water level. The frame loop uses the existing render passes.

**Visual outcome** — The refreshed captures show both Major fixes.
[Pose 1](screenshots/pose_1.jpg) shows the island and Tunupa reflected across clear water.
[Pose 4](screenshots/pose_4.jpg) retains the polygons and cracks on the shelf.
[Pose 2](screenshots/pose_2.jpg) and the [tour strip](screenshots/flythrough-strip.jpg) show the wider rock foot and broken crest.
I checked the captures against the supplied findings. No additional isolated review took place.

**Residual Minor items** — The shaded side of the island has low contrast in backlight.
Some cloud banks still look uniformly soft. The desktop peak remains above target.

## Frame times

| Profile | Tier | Resolution | Seconds | Samples | Avg ms | p99 ms | Max ms | RAF fps | Result |
|---|---:|---|---:|---:|---:|---:|---:|---:|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3602 | 3.710 | 7.579 | 17.925 | 60.0 | Peak failed |
| laptop (emulated) | 1 | 1920×1080 | 60.0 | 3608 | 4.335 | 7.613 | 19.247 | 60.0 | Pass |
| mobile (emulated) | 2 | 844×390 | 39.1 | 2346 | 2.358 | 5.075 | 12.326 | 60.0 | Pass |

The desktop average met the 11 ms limit. The maximum exceeded 16.7 ms by 1.225 ms.
The prior desktop run measured 3.795 ms average, 11.764 ms p99 and 24.505 ms maximum.
These runs do not isolate the cause of the peak.
The lead repeated the desktop-gpu profile on the same build (`verify_out/lead-desktop/verify_report.json`).
That run measured 4.304 ms average, 7.789 ms p99 and 10.031 ms maximum with 60.0 fps.
The peak varies between runs.
The laptop met the 16.7 ms average and 20 ms p99 limits.
Mobile met the 33.3 ms average and 30 fps targets. The mobile verifier sampled part of the 60-second tour.

## Build and checks

| File | Bytes | Gzip bytes | External references |
|---|---:|---:|---|
| `index.html` | 43910 | 19659 | None |
| `dev.html` | 53709 | 22340 | None |
| `readable.html` | 52677 | 21936 | None |

- Both build commands passed. Production stayed below 150,000 bytes. All seven source modules passed `node --check`.
- All three verifier commands exited 0. Each profile captured six poses and six tour frames.
  The reports show no page errors, console errors, WGSL errors or WebGPU warnings. No profile lost its device.
- `source/test.mjs index.html` opened the production build offline via `file://` in 1,323 ms. It reported zero errors and zero network requests.
- `source/controls.mjs` passed keyboard, pointer lock, touch, view selection, tour, walking, shelter collision, menu, HUD and mute checks.
  It also passed tier switching and crash recovery.
- `source/audit.mjs` exited 1 solely because of the desktop peak. All 36 frames passed the brightness and contrast checks.
- The lead repeated `source/test.mjs index.html` and `source/controls.mjs` on the final build. Both passed with zero errors.
- The lead rebuilt all three HTML files and confirmed identical MD5 hashes.
- FFmpeg converted the six desktop poses to 1600×900 JPEGs. It converted `verify_out/strip.png` to the 1440×1080 JPEG strip.
  FFprobe checked the dimensions of all seven files.

## Reproduction

Run these commands in Git Bash from the repository root.
The verifier requires the local skill script and cached Chromium. This pass used the existing dependencies.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP='G:/dev/projects/webgpu-demos/.tmp' TMP='G:/dev/projects/webgpu-demos/.tmp'
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
# For a fresh installation only
# mkdir -p .tmp uyuni-webgpu-world/verify_out
# npm install --no-audit --no-fund --save-dev playwright esbuild pngjs
# npm --prefix uyuni-webgpu-world/source install --no-audit --no-fund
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
ffmpeg -v error -y -i verify_out/pose_%d.png -vf scale=1600:-2:flags=lanczos -q:v 2 -frames:v 6 screenshots/pose_%d.jpg
ffmpeg -v error -y -i verify_out/strip.png -q:v 2 -frames:v 1 screenshots/flythrough-strip.jpg
for f in screenshots/*.jpg; do ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$f"; done
```

Read each profile log for the verifier outcome. Read `benchText` in the corresponding `verify_report.json` for GPU timings.
