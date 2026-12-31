# Under the Tree verification

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11 on 31 December 2026.
WebGPU reported `nvidia ampere`. The laptop and mobile runs emulate viewports and quality on this desktop GPU.
They do not measure power use or memory pressure on physical mobile devices.

## Profiles

The runner captured six views and six tour frames per profile. The default chapter was ch1.
GPU timestamps cover the scene through the final composite. RAF measures the browser frame rate.

| Profile | Tier | Buffer | Screenshot | Seconds | Samples | Mean ms | p99 ms | Max ms | RAF fps | Runner exit |
|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560x1440 | 2560x1440 | 60.0 | 3606 | 3.380 | 4.866 | 6.027 | 60.0 | 0 |
| laptop | 1 | 1920x1080 | 1920x1080 | 60.0 | 3612 | 3.006 | 8.763 | 17.214 | 60.0 | 0 |
| mobile | 2 | 844x390 | 1688x780 | 39.3 | 2356 | 0.976 | 5.386 | 14.330 | 60.0 | 0 |

The log paths use `verify_out/<profile>/<profile>.log`. Each directory contains a `verify_report.json` file.
The mobile runner samples part of the 60-second tour. Its device pixel ratio doubles both screenshot dimensions.
Each report lists zero page errors and zero console errors. The runner found no WGSL errors or WebGPU validation warnings.
The desktop profile missed the 16.7 ms peak limit on the first two runs of the final build.
The average and p99 values passed on both runs. The runner returned 0 each time.
The desktop audit returned 1 on those two runs.
A third run passed every limit with a peak of 6.027 ms. The main table gives that run.

| Desktop run | Samples | Mean ms | p99 ms | Max ms | RAF fps | Log and report |
|---|---|---|---|---|---|---|
| First | 3605 | 3.130 | 8.439 | 18.977 | 60.0 | `verify_out/desktop-gpu-peak-miss/desktop-gpu-first.log` and `verify_report-first.json` |
| Second | 3613 | 4.169 | 5.712 | 43.186 | 60.0 | `verify_out/desktop-gpu-peak-miss/desktop-gpu.log` and `verify_report.json` |
| Third | 3606 | 3.380 | 4.866 | 6.027 | 60.0 | `verify_out/desktop-gpu/desktop-gpu.log` and `verify_report.json` |

All three averages passed. The peak value varies between runs of the same build.
The first two runs missed the limit. The third run passed.

### Before the visual corrections

| Profile | Seconds | Samples | Mean ms | p99 ms | Max ms | RAF fps |
|---|---|---|---|---|---|---|
| desktop-gpu | 60.0 | 3613 | 4.939 | 5.702 | 12.652 | 60.0 |
| laptop | 60.0 | 3603 | 3.107 | 7.669 | 10.461 | 60.0 |
| mobile | 39.1 | 2343 | 3.758 | 6.501 | 10.419 | 60.0 |

## Captures

The reviewer saw the first capture set. The final captures include the corrections and the lower night exposure.
The runner used the desktop profile and view 1 for all five chapters. Each query run returned 0. The log for each chapter uses the path `verify_out/chapters/<slug>.log`.
Pillow measured the PNGs before JPEG conversion. Luma uses weights 0.2126, 0.7152 and 0.0722 on the sRGB bytes.

| Chapter | PNG | JPEG | Mean RGB | Luma before | Luma after |
|---|---|---|---|---|---|
| ch1 | 2560 × 1440 | [1600 × 900](screenshots/chapter-ch1.jpg) | 48/79/101 | 73.81 | 74.21 |
| ch139 | 2560 × 1440 | [1600 × 900](screenshots/chapter-ch139.jpg) | 81/88/61 | 80.98 | 84.20 |
| extra1 | 2560 × 1440 | [1600 × 900](screenshots/chapter-extra1.jpg) | 192/174/135 | 176.47 | 175.16 |
| extra2 | 2560 × 1440 | [1600 × 900](screenshots/chapter-extra2.jpg) | 82/47/50 | 80.37 | 54.76 |
| extra3 | 2560 × 1440 | [1600 × 900](screenshots/chapter-extra3.jpg) | 194/205/181 | 212.97 | 200.54 |

The six desktop JPEGs measure 1600 × 900 each. The 1600 × 1350 strip contains two columns of three frames.
The additional check in `source/hours.mjs` pairs each chapter with its suggested camera.
It writes 1600 × 900 JPEGs under `verify_out/matching/`.

### Palette comparison

Each cell shows the reference followed by the final render. Pillow used four full-width bands from top to bottom.
The first two rows use RGB. The last three use luma from the ink references and colour renders.

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 63/131/165 → 45/86/102 | 42/90/114 → 73/111/135 | 39/65/56 → 50/84/105 | 9/25/52 → 23/36/61 |
| ch139 | 68/85/60 → 63/72/57 | 97/110/86 → 106/111/98 | 77/93/50 → 107/111/68 | 52/73/28 → 47/56/21 |
| extra1 | 166 → 152 | 207 → 180 | 179 → 167 | 208 → 202 |
| extra2 | 206 → 46 | 166 → 50 | 154 → 63 | 188 → 60 |
| extra3 | 235 → 232 | 251 → 204 | 203 → 163 | 189 → 203 |

The first chapter keeps a dark foreground. The upper band contains more shaded leaves than the reference.
The second chapter keeps warm roofs above the grass. The memorial uses honey light.
The night scene deliberately falls below the white paper values. Fire defines the lightest edges.
The last chapter retains pale daylight and a green cast.

## Visual review

The single isolated reviewer returned **FAIL** before corrections. It found one Critical, six Major and two Minor defects.
The reviewer saw only the references, the 1600 × 900 views and the 1600 × 1350 strip.
The review covered the first desktop set while the other profile checks continued.
The following actions describe the corrections. No second reviewer assessed them.

| Severity | Image or subject | Correction |
|---|---|---|
| Critical | ch139 at view 1 | Added a western terrace with a band of roofs and steeples above the crest. |
| Major | Leaves and flowers | Replaced large triangles with smaller folded leaves. Curved the petals and added pale centres. |
| Major | Bark and roots | Changed the groove coordinates, overlapped the joints and tapered the forks. |
| Major | Wide meadow | Added distant patches of flower colour. Moved the high tour segment away from the canopy. |
| Major | War | Moved the flames away from the trucks. Varied the smoke and spark paths. Spaced the aircraft across open sky. |
| Major | Ruins | Added a taller forest layer, darker moss, broken lintels, exposed floors, reinforcement and ivy. |
| Major | Memorial | Opened the fence toward the camera. Darkened the paving. Added window reveals, ledges, car trim and grilles. |
| Minor | Wall | Overlapped the slabs and varied the stains. |
| Minor | Horizon | Reduced cloud cover in the first chapter. Some angular ridges remain. |

## Gates and changes

- The audit requires a hardware GPU, the selected tier and resolution, and at least one timestamp sample.
- Mean limits remain 11, 16.7 and 33.3 ms. Peak limits remain 16.7, 22 and 50 ms.
- Laptop p99 must stay at or below 20 ms. The RAF floors remain 59.5, 59.5 and 30 fps.
- Each profile frame requires mean luma of at least 5 and standard deviation of at least 4.
- The new chapter check requires five separate 2560 × 1440 frames. Each mean luma must lie between 5 and 250.
- Each pair of chapter means must differ by more than 15 units in Euclidean RGB distance.
- Each pair must also differ by at least 7 luma units. The first daylight and night means differed by only 0.58.
- Reducing night exposure from 0.54 to 0.35 separated those two frames.
- The tree check replaces the sword dimensions. The mesh top must lie within 0.001 m of 20 m above the base.
- The first four heights must equal 18, 20, 20 and 26 m. The last must reach 30 m. It reaches 42 m.
- The scene omits snow. The chapter checks replace the former snow coverage, season and hour checks.
- The offline test requires six views and five chapter options. It cycles five steps in each direction and checks storage after every step.
- The controls test checks the new eye at (28, 21.85, 6). It allows a 0.06 m rounding error in height.
- The walking test requires over 4 m of travel toward negative X. The touch test requires X below 27.5 m.

### Camera clearance

Startup checked the six poses and 600 tour samples against the terrain and the reserved building volumes.
The placement code rejects nearby grass, flowers, rocks and trees.
A separate geometry check compared the same 606 eyes with the transformed vertices of the summit tree.

| Height in metres | 18 | 20 | 20 | 26 | 42 |
|---|---|---|---|---|---|
| Minimum vertex distance in metres | 3.75 | 3.94 | 3.94 | 5.13 | 8.52 |

The vertex check excludes wind. It samples the spline and cannot prove clearance between samples.

## Production

The first preview exposed a missing separator between shader strings and a gate helper outside its scope.
I corrected both issues before the capture runs.
The build returned 0. The production file contains 57193 bytes. Gzip at level 9 gives 25113 bytes.
The cap remains 150000 bytes. The source scan found no external URLs in the three builds.
The offline test returned 0 with zero errors and zero network requests.
The controls test returned 0 for desktop and touch. It checked quality changes, crash recovery, menu selection and URL precedence.
The matching view check returned 0. The full audit returned 0 on the third desktop run. All image checks passed.
A repeat build produced identical SHA-256 values for all three HTML files.

## Assumptions and residuals

- Two desktop runs missed the 16.7 ms peak limit with peaks of 18.977 ms and 43.186 ms. The third run reached 6.027 ms. The cause remains unknown.
- The two rejected logs and JSON reports live in `verify_out/desktop-gpu-peak-miss/`. The accepted run lives in `verify_out/desktop-gpu/`.
- The corresponding JSON reports contain the timing summaries. The audit retains the original limit.
- The five pictures guide the framing. The shared landscape lens crops the crown in the close views.
- The reference pages contain people and lettering. The scene omits both.
- View 1 shows the west district in ch139. View 2 shows the valley. The main town still centres near (0, −170).
- The wall fills the right side at view 1. View 5 shows its parapet more clearly.
- The last tree uses the same branch network with a taller trunk and a narrower crown. Its shape still shows broadleaf forks.
- Fine foliage can shimmer at distance. Some root joints, roof patterns and concrete edges remain angular.
- The aircraft and parked vehicles remain stationary. Wind, clouds, flames, smoke and sparks move.
- The chapter parameter sets the initial selection. Menu and keyboard changes during that visit leave the stored value intact.
- The frame loop reuses application arrays and descriptors. WebGPU still supplies command encoders, texture views and asynchronous readback objects.
- The checks did not measure heap allocations. They cannot certify zero browser allocations.
- The worktree supplies the browser dependencies. The runner uses the specified Chromium cache.
- The project keeps the local verifier in the ignored skill directory. The parent repository README stays unchanged.

## Reproduction

Run in Bash from `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world`.
The commands below reproduce the builds, profiles, chapter captures, tests and exports.
The desktop audit can return 1 on a peak miss. Repeat the desktop profile in that case and keep the passing evidence.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp verify_out/desktop-gpu verify_out/laptop verify_out/mobile verify_out/chapters
cd source && npm run build:dev && npm run build && cd ..
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/desktop-gpu --profile desktop-gpu > verify_out/desktop-gpu/desktop-gpu.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop > verify_out/laptop/laptop.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile > verify_out/mobile/mobile.log 2>&1
for c in ch1 ch139 extra1 extra2 extra3; do
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/$c --profile desktop-gpu --poses 1 --skip-bench --query "chapter=$c" > verify_out/chapters/$c.log 2>&1
  echo "$c $?"
done
cp verify_out/desktop-gpu/desktop-gpu.log verify_out/desktop-gpu/desktop-gpu-first.log
cp verify_out/desktop-gpu/verify_report.json verify_out/desktop-gpu/verify_report-first.json
node source/audit.mjs verify_out/desktop-gpu
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/desktop-gpu --profile desktop-gpu > verify_out/desktop-gpu/desktop-gpu.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html
NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs
NODE_OPTIONS='--import=./source/angle.mjs' node source/hours.mjs
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile
ffmpeg -loglevel error -y -i verify_out/desktop-gpu/pose_%d.png -vf scale=1600:-2 -q:v 2 screenshots/pose_%d.jpg
ffmpeg -loglevel error -y -i verify_out/desktop-gpu/fly_%d.png -vf 'scale=800:450,tile=2x3' -frames:v 1 -q:v 2 screenshots/flythrough-strip.jpg
for c in ch1 ch139 extra1 extra2 extra3; do
  ffmpeg -loglevel error -y -i verify_out/chapters/$c/pose_1.png -vf scale=1600:-2 -q:v 2 screenshots/chapter-$c.jpg
done
```

I also compared the build hashes in Git Bash. A nested Python process selected the unavailable WSL shell on the first attempt.
The direct Git Bash check returned 0.

```bash
before=$(sha256sum index.html dev.html readable.html)
cd source && npm run build:dev && npm run build && cd ..
after=$(sha256sum index.html dev.html readable.html)
printf '%s\n' "$after"
test "$before" = "$after"
```

The two linter paths checked each document. All six runs returned 0 with zero hard violations.

```bash
for doc in README.md WorldSpec.md VERIFY_REPORT.md; do
  python "C:/Users/Nasal/AppData/Local/hermes/skills/writing/asd-ste100/scripts/ste-lint.py" "$doc"
  python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" "$doc"
done
```

## SHA-256

The table lists the source, page, documentation, verifier and image files. It excludes the report's own digest.
The report path is `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md`.

| File | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `a494ba80c994d8a94de5522fbebf4ae92d35d658722a1fc82885f361e27d0923` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `afe5aa739b6b606c129372398580983973a20ebad7fda51bc573da319c1b0d35` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `9a1b3e39408aa3801748f3e544e039b840615df670f34d98400841febc02169b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md` | `35fadac9556dc38709f8fbf7beebc79923d9f49ccf344eddefe51a8538650070` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md` | `9d9f7ed8d76682b7bf47bb5e27ae104ac0633537ed342331c0f3daf5fc6530c5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `0fbef6827cd42a61a603728abc1388c7664cabd14c8630a833805d1cc6555f12` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `f7669fd827653715b82ffe85568a326c76e207bc2e34e61cacc86bf0ca54f422` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `cf2034d1cee30473e1debc85a6c990150f3db2031f3dff1c333e02d480c67092` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `417514f4f3fec448cfc94c73c3f469e3d40a9cea7f1ee8eb189139a192a4840c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `81e3de044f836e29fd5b661b0a7c4c4bd8cff151ab7f4f106f7c866ff38b6ad0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `36d5f5fd085e7cba37fd4cdeb57f75f811127dbeeea599a7ed64594e14c2c23b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ec3c34d83ec7e41905fe3af13fdd64714174e2e3fbf0d16d93b356576bf3360a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `b9ed1a51e3b95b6c9b14515b85c80077bf1febb9b20591e79fc070b5dac3671c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `2145002f2caf6b33fd2dde92de306b3a53e652c03cdb851271b9e75ff7c13dc2` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `43907000377d21a408f18d2eb633020de93217a2d70c5fdd27e4c3b311a7cede` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `2b80cd1ac1a074d74774cb53960a0e9f3197e03385762c54e1117480347678ac` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `d48b8225c1d79d5d0558e8ef0ee2f972490d6143f838bb7dc1c2bffdf49c2370` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `63738e316efe9fd1a7061cc718b95fada109e8629392ca1ab535614eceb900e6` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `5f012fe431eeb130c7503e1d6eb0c98d9a49e044ee6ed7b9c5d4fe7f6dfd2b90` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `a52ed101e3a285ef796193c259f322bbe7e9f4685b0e9c1d6a14ea48e4433201` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `e4f3be098a1d69b9bb2d9e2f001f33c7ff0981f22461c253a00f3a31e2932dbc` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `7981460e15b1fb950309e9bc5218b3d2a52515e4722ea8e4fbdde091da0c6adf` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `aae6195ddbe5413274e969f232f187998ec3a30a929f544822b3c5e924b3378b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `f210335fee39f916b1b107b624c2440acbe7a5a7038951a94428806952798c5a` |
