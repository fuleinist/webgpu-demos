# Tianzi Mountain verification

## Environment

The Windows host reported version 10.0.26120.0. The tests used Node.js v26.12.1, npm 11.20.0 and Playwright with cached Chromium 161.0.8219.4.
ANGLE used D3D11 on an NVIDIA GeForce RTX 3090. All three profiles used this GPU.
Laptop and mobile emulate viewports and quality levels. These tests cannot establish performance or memory limits on physical laptops or phones.

## Visual review

One isolated Codex reviewer compared all five supplied photographs with six views and six flight frames at 1600×900.
The reviewer saw no code or timing data. The review returned FAIL with 3 Critical, 4 Major and 1 Minor finding.
I kept the original build and captures in `verify_out/snapshot_v1`. I made one fix round for the Critical and Major findings.

| Severity | View | Finding | Change |
|---|---|---|---|
| Critical | 1, flight 6 | The railing crossed the peaks. Cabins entered the right edge. | I moved the camera beyond the railing and steepened the cable descent below the first span. |
| Critical | 2 | Fog hid Imperial Brush Peak. | I raised the camera and lowered the cloud ceiling near the saddle. |
| Critical | 5 | A cliff, cables and a large crown hid the shelf. | I moved the camera west, lowered nearby rock and added flowering shrubs to a projecting shelf. |
| Major | 4, flight 3–5 | Repeated flat pillars blocked the basin. | I raised the western view and varied taper, crown notches, vertical grooves and ledges. |
| Major | 1, 4–6, flight 2–6 | Angular crowns and polygon cracks overwhelmed the stone. | I reduced crown size and added irregular branches, ledge plants, mineral streaks and broken bedding. |
| Major | 1–2, flight 1–4 | Uniform fog and radial streaks obscured depth. | I varied the ceiling across the valley and softened the contrast of the shadows in mist. |
| Major | 3, 6, flight 2 | Wood, paint and glass looked plastic. | I darkened the timber and paint. I added contact shading, cabin trim, reflections and interior shading. |
| Minor | 1, 3, flight 5–6 | Distant cables broke into dashes. | I left this item unchanged. |

The single review preceded the fixes. No second independent verdict establishes a final defect count.

**Residual issues** — Distant cables still break into dashes. Some crowns and cabin edges remain angular.
The [strip](screenshots/flythrough-strip.jpg) shows a straight edge on the back of the ridge in flight frames 2 and 3.
The cable line remains at the left edge of [view 5](screenshots/pose_5.jpg). It clears the flower shelf.
The scene approximates the viewpoints and distance between landmarks.

## Frame times

The table reports GPU timestamps and browser animation rates. The mobile verifier samples part of the 60-second tour.

| Profile | LV | Resolution | Seconds | Samples | Avg ms | p99 ms | Max ms | RAF fps | Result |
|---|---:|---|---:|---:|---:|---:|---:|---:|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3608 | 5.875 | 6.971 | 11.916 | 60.0 | Pass |
| laptop (emulated) | 1 | 1920×1080 | 60.0 | 3609 | 4.950 | 7.511 | 12.004 | 60.0 | Pass |
| mobile (emulated) | 2 | 844×390 | 38.7 | 2323 | 3.576 | 6.926 | 21.815 | 60.0 | Pass |

The desktop average limit is 11 ms. The maximum target is 16.7 ms.
Laptop has a 16.7 ms average limit and a 20 ms p99 limit. Mobile requires at most 33.3 ms on average and at least 30 fps.

The build before review recorded the following results. All three runs exited 0 and passed the audit.

| Profile | Avg ms | p99 ms | Max ms | RAF fps |
|---|---:|---:|---:|---:|
| desktop-gpu | 5.156 | 9.629 | 16.474 | 60.0 |
| laptop | 3.889 | 8.520 | 21.173 | 60.0 |
| mobile | 2.556 | 10.249 | 21.332 | 60.0 |

### Earlier measurements

Each row comes from `verify_out/<run>/<profile>/verify_report.json`.
All nine verifier processes exited 0. Desktop missed the average limit in these three runs.

| Run | Profile | Avg ms | p99 ms | Max ms | RAF fps |
|---|---|---:|---:|---:|---:|
| initial | desktop-gpu | 37.197 | 46.966 | 52.120 | 21.9 |
| initial | laptop | 3.773 | 8.010 | 11.336 | 60.0 |
| initial | mobile | 0.966 | 2.035 | 5.157 | 60.0 |
| tuning | desktop-gpu | 11.054 | 45.937 | 126.950 | 43.5 |
| tuning | laptop | 4.323 | 6.712 | 8.651 | 60.0 |
| tuning | mobile | 2.292 | 13.767 | 135.245 | 58.8 |
| opaque | desktop-gpu | 47.905 | 77.670 | 88.767 | 17.6 |
| opaque | laptop | 3.949 | 8.117 | 23.198 | 60.0 |
| opaque | mobile | 2.779 | 12.189 | 24.273 | 60.0 |

I reduced shadow storage and the size of the sky texture. I separated opaque terrain from foliage and reused render targets at the benchmark resolution.
The menu now uses bloom for blur. Other applications also used GPU memory during these tests.
The measurements do not isolate the cause of the timing changes.

## Build and checks

| File | Bytes | Gzip bytes | External references |
|---|---:|---:|---|
| `index.html` | 46260 | 21015 | None |
| `dev.html` | 56716 | 23796 | None |
| `readable.html` | 55650 | 23384 | None |

* Both npm builds and all seven `node --check` commands exited 0. Production stayed below 150000 bytes.
* The three final verifier commands exited 0. Each profile captured six poses and six flight frames.
  The reports contain zero page errors, console errors, WGSL errors or WebGPU validation warnings.
* Both audit commands exited 0. All 36 images passed the luminance and contrast checks.
  The HTML search found no `http` matches. The audit measured gzip at level 9.
* The production test opened `index.html` offline via `file://` in 1288 ms. It reported zero errors and zero network requests.
* The controls test passed pointer lock, keyboard, touch, walking, deck collision, six views, tour, mute, HUD and menu checks.
  It also passed tier changes and crash recovery.
* The production MD5 was `95C008EF2A5F423642E716E7648D1BAF` before and after the rebuild.
* FFmpeg converted the desktop captures. FFprobe reported 1600×900 for each view and 1440×1080 for the strip.
  The strip includes the six poses above the six tour frames.

The first offline test exposed a WGSL vector comparison error. The first controls test exposed gaps between rail posts.
I fixed the types and added continuous collision along the railing before the visual review.
The local directory `verify_out/` contains the logs, reports, captures and snapshots. Each profile has its own directory.
The verifier copy matches the supplied file. Its MD5 is `FDF5BE5E7D762485A1B17861FAD0B2C5`.

## Reproduction

Run these commands in Git Bash from `tianzi-webgpu-world/`.
The verifier requires the local skill script and cached Chromium. The worktree supplies Playwright, pngjs and esbuild.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp verify_out screenshots
npm --prefix source run build:dev
npm --prefix source run build
for f in source/src/*.js
do
  node --check "$f" || exit 1
done
export NODE_OPTIONS='--import=./source/angle.mjs'
for p in desktop-gpu laptop mobile
do
  mkdir -p "verify_out/$p"
  node skill/scripts/verify_world.mjs --html dev.html --out "verify_out/$p" --profile "$p" > "verify_out/$p/$p.log" 2>&1 || exit 1
done
node source/test.mjs index.html
node source/controls.mjs
node source/audit.mjs
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile
ffmpeg -v error -y -i verify_out/desktop-gpu/pose_%d.png -vf scale=1600:-2:flags=lanczos -q:v 2 screenshots/pose_%d.jpg
ffmpeg -v error -y -i verify_out/desktop-gpu/strip.png -q:v 2 screenshots/flythrough-strip.jpg
for f in screenshots/*.jpg
do
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$f"
done
unset NODE_OPTIONS
md5sum index.html
npm --prefix source run build
md5sum index.html
```

Read `benchText` in each `verify_report.json` for the GPU measurements.
If only the desktop maximum exceeds 16.7 ms, repeat that profile once in `verify_out/desktop-repeat`.
