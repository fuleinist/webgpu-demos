# Tianzi Mountain verification

## Scope

I tested the scene on an NVIDIA GeForce RTX 3090. Chromium used ANGLE with D3D11.
The host used Node.js v26.12.1, npm 11.20.0 and Playwright 1.66.1.
Laptop and mobile emulate viewport size and quality on the same GPU.
These runs cannot establish performance or memory limits on physical laptops or phones.

## Season and material changes

* Summer uses warm direct light, green foliage and a thinner cloud layer.
  Winter lowers the sun and mist ceiling. It adds snow on upward surfaces, bare branches and drifting flakes.
  The same scene data and camera path serve both seasons.
* World coordinates anchor the sandstone grain, bedding and rain stains.
  The shader varies roughness and normal direction. Recessed joints and occlusion darken crevices.
* The deck uses individual planks with knots, gaps and grain. Steel brackets and bolts join the rail to the posts.
  The cabins have window frames, reflective glass, panel seams and roof equipment. The hangers follow the cable sag.
* The lighting model combines diffuse sky and ground light with direct sun, filtered shadows and Fresnel reflection.
  Depth limits the mist integral. The final pass adds bloom and uses an ACES curve.
* The camera coordinates did not change. I updated the entries for views 2 and 4 in [WorldSpec](WorldSpec.md) to match the engine.

## GPU times

Each row identifies a directory under `verify_out/`. The verifier wrote `run.log` and `verify_report.json` there.
The audit wrote `audit.log` and `strip.png`. The table uses GPU timestamps. RAF measures browser animation frames per second.
Mobile measures part of the tour.

| Run | Season | LV | Viewport | Seconds | Samples | Mean ms | P99 ms | Peak ms | RAF | Result |
|---|---|---:|---|---:|---:|---:|---:|---:|---:|---|
| v2/desktop-gpu | Summer | 0 | 2560×1440 | 60.0 | 3614 | 6.357 | 10.187 | 17.358 | 60.0 | Peak miss |
| v2/desktop-repeat | Summer | 0 | 2560×1440 | 60.0 | 3616 | 6.410 | 10.646 | 18.369 | 60.0 | Peak miss |
| trim/desktop-gpu | Summer | 0 | 2560×1440 | 60.0 | 3605 | 6.490 | 15.649 | 19.603 | 60.0 | Peak miss |
| trim/desktop-gpu-repeat | Summer | 0 | 2560×1440 | 60.0 | 3608 | 6.432 | 15.355 | 18.798 | 60.0 | Peak miss |
| trim/winter | Winter | 0 | 2560×1440 | 60.0 | 3604 | 6.374 | 13.171 | 17.809 | 60.0 | Peak miss |
| trim/winter-repeat | Winter | 0 | 2560×1440 | 60.0 | 3607 | 6.650 | 9.838 | 19.249 | 60.0 | Peak miss |
| trim/laptop | Summer | 1 | 1920×1080 | 60.0 | 3615 | 4.639 | 8.259 | 13.415 | 60.0 | Pass |
| trim/mobile | Summer | 2 | 844×390 | 38.9 | 2333 | 2.653 | 7.988 | 25.631 | 60.0 | Pass |
| final/desktop-gpu | Summer | 0 | 2560×1440 | 60.0 | 3606 | 6.933 | 10.607 | 19.167 | 59.9 | Peak and RAF miss |
| final/desktop-gpu-repeat | Summer | 0 | 2560×1440 | 60.0 | 3612 | 7.007 | 12.248 | 20.165 | 60.0 | Peak miss |
| final/winter | Winter | 0 | 2560×1440 | 60.0 | 3601 | 6.606 | 10.547 | 17.317 | 60.0 | Peak miss |
| final/winter-repeat | Winter | 0 | 2560×1440 | 60.0 | 3611 | 6.716 | 11.280 | 17.743 | 60.0 | Peak miss |
| final/laptop | Summer | 1 | 1920×1080 | 60.0 | 3611 | 4.861 | 10.444 | 19.934 | 60.0 | Pass |
| final/mobile | Summer | 2 | 844×390 | 39.0 | 2342 | 2.524 | 13.242 | 27.003 | 60.0 | Pass |

The desktop limits are 11 ms for the mean and 16.7 ms for the peak.
Laptop allows a 16.7 ms mean and a 20 ms p99. Mobile allows a 33.3 ms mean.

The `v2` runs precede the filter change. The `trim` runs use four bilinear comparisons per shadow sample on High and Medium.
The earlier filter used nine. Low kept one comparison. The change did not reduce the measured desktop peak.
The measurements do not establish the cause of the spikes.

The `final` runs include the changes from the visual review.
The first final Summer desktop run measured 59.9 fps against a 60.0 fps target. Its repeat measured 60.0 fps.
The combined audit accepts rates from 59.5 fps. It exited 1 because both desktop repeats exceeded the peak limit.
The laptop and mobile audits exited 0. All final averages met their limits.

The verifier exited 0 for every run. Each run captured six poses and six flight frames.
The reports contain zero page errors, console errors, WGSL errors or WebGPU validation warnings.
The image checks passed for every final run. I retained the desktop repeats for the published images.

## One visual review

An isolated reviewer compared the five supplied photographs and eight video frames with the desktop captures from `trim`.
The reviewer saw only images and the visual brief. FFmpeg scaled the review images to 1600×900.
The reviewer examined six views and six tour frames per season. The verdict was **FAIL** with zero Critical, five Major and two Minor findings.
I saved the build in `verify_out/trim/snapshot/` before the changes.

| Major finding | Affected views | Change for the final capture |
|---|---|---|
| Stacked cliffs and stretched streaks | Views 2, 4 and 5, flight 2–4 | I cut local ledges, deepened vertical splits and varied the direction of water stains. |
| Grid of long deck columns | Flight 2–3 | I extended the rock beneath the path and anchored short braces in it. |
| Snow bands and white patches on steep walls | Winter views 4–6, flight 4 | I limited snow to flatter rock facets and broke the cover into patches. |
| Sparse, angular crowns | Views 1, 2 and 5, flight 3 and 6 | I varied branch spread and tuft height. I added foliage along the ridge and detail at the canopy edges. |
| Uniform fog and flat ridges | Views 4–6, flight 1, 4 and 5 | I opened gaps in the mist, varied distant rock colour and increased warm side light in Summer. |

I kept the two Minor issues. Board seams can form curved bands in view 3. The cabin can overlap a pillar in view 6.
The requested single pass ended before these changes. The final captures have no second visual verdict.
Stills cannot establish whether motion causes shimmer or sudden changes in detail.

## Build and test results

| File | Bytes | Gzip bytes at level 9 |
|---|---:|---:|
| `index.html` | 52631 | 23727 |
| `readable.html` | 63921 | 26805 |
| `dev.html` | 65072 | 27237 |

Both npm builds and all twelve syntax checks exited 0.
The bundle audit found no external references. The production limit is 150000 bytes.
The MD5 of `index.html` was `27F37D146F439D7166A76FB131FC6965` before and after the final rebuild.
The offline production test reached the start button in 1652 ms. It reported zero errors and zero network requests.
The controls test passed keyboard, pointer lock, touch, movement, deck collision, six views, tour, mute, HUD, menu and crash recovery.
It also passed season changes with V and the menu. The browser retained Winter across quality changes.
The final local logs are `production.log`, `controls.log`, `bundle.log`, `profiles.log` and `md5.log` in `verify_out/final/`.

FFmpeg converted the PNG files in `verify_out/final/desktop-gpu-repeat/` and `verify_out/final/winter-repeat/`.
FFprobe measured 1600×900 for each of the twelve views. The two strips retain the audit size of 1440×1080.
The [Summer strip](screenshots/flythrough-strip.jpg) and [Winter strip](screenshots/winter-flythrough-strip.jpg) show six poses above six flight frames.
All 23 project README links and 39 root README links resolve locally.
All seven files in `verify_out/snapshot_v1_screenshots/` still match the files in commit `9e658a4`.

## Reproduce the checks

Use Git Bash in `tianzi-webgpu-world/`. The worktree supplies esbuild, Playwright and pngjs.
The verifier requires the local skill script and cached Chromium.
npm starts the build in `source/`. The build commands use an absolute URL for the same preload.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH="C:/Users/Nasal/AppData/Local/ms-playwright"
export NODE_OPTIONS='--import=./source/angle.mjs'
mkdir -p .tmp verify_out screenshots
preload="--import=file:///$(pwd -W)/source/angle.mjs"
NODE_OPTIONS="$preload" npm --prefix source run build:dev
NODE_OPTIONS="$preload" npm --prefix source run build
for f in source/src/*.js source/*.mjs
do
  node --check "$f" || exit 1
done
node source/test.mjs index.html
node source/controls.mjs
node source/audit.mjs
md5sum index.html
NODE_OPTIONS="$preload" npm --prefix source run build
md5sum index.html
```

The ANGLE preload passes `--season` to the developer build. The benchmark identifies the active season.
The verifier opens the local HTML through a loopback server. The production and control tests use offline `file://` URLs.

```bash
capture() {
  out="verify_out/fresh/$1"
  mkdir -p "$out"
  node skill/scripts/verify_world.mjs --html dev.html --profile "$2" --season "$3" --out "$out" > "$out/run.log" 2>&1 || return 1
  node source/audit.mjs "$out" > "$out/audit.log" 2>&1
}
capture desktop-gpu desktop-gpu summer
capture winter desktop-gpu winter
capture laptop laptop summer
capture mobile mobile summer
```

If only the desktop maximum exceeds the limit, repeat that season once in a separate directory.
Use the repeat directory for that season in the next commands. Keep both audit logs.

```bash
summer=verify_out/fresh/desktop-gpu
winter=verify_out/fresh/winter
node source/audit.mjs "$summer" "$winter" verify_out/fresh/laptop verify_out/fresh/mobile
ffmpeg -v error -y -i "$summer/pose_%d.png" -vf scale=1600:-2:flags=lanczos -q:v 2 screenshots/pose_%d.jpg
ffmpeg -v error -y -i "$winter/pose_%d.png" -vf scale=1600:-2:flags=lanczos -q:v 2 screenshots/winter_%d.jpg
ffmpeg -v error -y -i "$summer/strip.png" -q:v 2 screenshots/flythrough-strip.jpg
ffmpeg -v error -y -i "$winter/strip.png" -q:v 2 screenshots/winter-flythrough-strip.jpg
for f in screenshots/*.jpg
do
  ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$f"
done
git diff --check
git status --porcelain
```
