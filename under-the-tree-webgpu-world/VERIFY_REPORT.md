# Under the Tree verification — round 05

## Changes from round 04

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 05 captured and audited all 30 camera views (six views for each chapter) against `ref1` to `ref7`. It closed two Major defects and eight Minor defects:

- `ch1` adds pitched terracotta roofs to all outer-ring buildings (`r > 260`). Town vertices increase from 119467 to 148517 and triangles increase from 65334 to 77784.
- `ch1` continues the warm dirt entry road across the raised outer street ramp behind the gate (`p.z > -285`, `p.z < -175`).
- `ch1` gently increases clear blue sky saturation while keeping overall luma (`73.92`) well separated from `ch139` (`84.38`).
- `ch139` adds a third harmonic wave to the diagonal sun shafts for multiple softer rays across the valley. It widens and raises the scattered slope conifers (`h = 3.0..7.2 m`, whorl width `0.24 h`) so they read as fuller pines in view 6.
- `extra1` tapers both ends of each curved memorial hedge row (`seg === 0` and `seg === 9`) to `0.01 m` radius to close every hollow tube end.
- `extra1` moves view 2 (`Iron Fence`) to `(-19.8, 27, 13.6)` so the foreground lamp post no longer crosses the trunk. It also adds fine turf grain inside the memorial lawn and gravel texture on flat parapet roofs.
- `extra2` moves view 2 (`Launchers`) to `(14.5, 26.4, 21.5)` so both tilted launcher trucks flank the trunk clearly. It darkens `id=24` streets under soot and slightly reduces maximum foreground ember size.
- `extra3` replaces the discontinuous `floor`/`fract` redwood tier formula with a smooth periodic wave and clamps protruding `id=8` oak limbs inside the trunk radius (`boleR * 1.19`). It also tightens the flared trunk skirt so the 15 buttress roots emerge clearly around the base in view 2.

## Terrain parity

| Chapter | Signature (SHA-256) | Shared meshes drawn | Result |
|---|---|---|---|
| ch1 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| ch139 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| extra1 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| extra2 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| extra3 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |

The builder uploaded 3 terrain meshes (`terrain=77a5a6bc99ff`, `valley=88b9590c755e`, `farHills=291cf855ba17`).

## Aligned valley town counts and centroids

| Chapter | Buildings | Centroid X (m) | Centroid Z (m) | Distance from (0, −700) | Minimum buildings | Max distance |
|---|---|---|---|---|---|---|
| ch1 | 3082 | −0.28 | −698.68 | 1.35 m | 2000 | 20 m |
| ch139 | 3637 | −3.68 | −701.06 | 3.83 m | 2000 | 20 m |
| extra1 | 3757 | 0.62 | −683.87 | 16.14 m | 2000 | 20 m |
| extra2 | 3198 | 0.58 | −700.91 | 1.08 m | 2000 | 20 m |
| extra3 | 3136 | 1.42 | −700.10 | 1.42 m | 2000 | 20 m |

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3609 | 4.413 | 11 | 7.813 | 10.974 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3601 | 3.981 | 16.7 | 7.569 | 10.135 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.0 | 2340 | 2.597 | 33.3 | 5.044 | 22.623 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 48.00/80.12/88.87 | 73.92 | 48.05/80.09/88.87 | 73.91 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 80.95/88.26/55.97 | 84.38 | 80.92/88.24/56.03 | 84.36 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 163.89/170.30/151.58 | 167.58 | 163.94/170.30/151.70 | 167.61 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 51.40/36.63/39.03 | 39.95 | 51.29/36.66/38.92 | 39.93 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 185.24/190.81/183.63 | 189.10 | 185.31/191.05/183.74 | 189.30 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 51.68/92.80/114.54 | 76.55/121.01/155.69 | 41.87/66.93/67.71 | 22.09/39.61/17.56 |
| ch139 | 105.94/108.29/81.44 | 84.81/88.02/67.94 | 71.71/79.83/51.26 | 61.24/76.81/23.47 |
| extra1 | 166.55/179.64/161.58 | 172.04/175.56/168.59 | 154.64/158.77/139.02 | 162.52/167.25/137.62 |
| extra2 | 41.24/35.58/46.03 | 48.99/31.47/32.93 | 73.74/41.50/29.51 | 41.16/38.08/47.21 |
| extra3 | 228.16/230.40/229.11 | 219.44/222.27/220.18 | 200.31/204.53/200.71 | 93.32/107.01/84.97 |

## Per-chapter view labels

| Key | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| 1 | Wall Meadow | Late Sun | Memorial | Night Siege | Giant Tree |
| 2 | Flower Slope | Trunk Valley | Iron Fence | Launchers | Broken Walls |
| 3 | Outer Gate | Town Crest | Vintage Cars | Air Raid | Mossy Rubble |
| 4 | Wall Walk | Market Roofs | Stone Streets | Burning City | Lost Streets |
| 5 | Valley Aerial | Basin Aerial | City Aerial | Fire Aerial | Ruin Aerial |
| 6 | Hill Crest | Grove Edge | Clock Plaza | Smoke Towers | Conifer Slope |

All 30 labels are unique across the five chapters.

## Gate results

| Command | Exit | Notes |
|---|---|---|
| `npm run build:dev` / `npm run build` | 0 | `index.html` 70,462 bytes (30,699 gzip), `dev.html` 88,394 bytes (35,649 gzip), `readable.html` 87,309 bytes (35,231 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.413 ms, p99 7.813 ms, max 10.974 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.981 ms, p99 7.569 ms, max 10.135 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 2.597 ms, p99 5.044 ms, max 22.623 ms, 0 errors |
| Five chapter `pose_1` captures | 0 | All five exited 0 with 0 errors |
| `node source/test.mjs index.html` | 0 | 5 distinct view sets, 0 errors, 0 network requests |
| `node source/controls.mjs` | 0 | Desktop and touch passed |
| `node source/hours.mjs` | 0 | Exited 0 |
| `node source/terrain.mjs` | 0 | 5 identical SHA-256 rows, 3 meshes built |
| `node source/audit.mjs ...` | 0 | Terrain parity, town counts, centroids, 30 labels, tree heights, bundle size, profiles, luma and RGB checks passed |
| Second build SHA-256 check | 0 | `index.html`, `dev.html` and `readable.html` reproduced byte-identically |

## SHA-256

The table excludes this report at `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md`.

| File | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `c0d8f4fa64b1d92e0c1f1a7eb19dea62115142644bd1095a396a96bb597d18af` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `2a49936589cbe0d69c81a872bde554cdf46a81e583b716cbeb9590ac589b9bf3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `13bf5487e96504a47b14891aa3b077d220536c81c810b3c6ee03aceb7aac0b3d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `126306a8cb7222d0a59c95653fd42b127b5ecf5235d9d217886f62bd7aeb8588` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `948901160cba854cec64432d8a6ff44021d6fb5e5871974e5d7b6e130529109c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `7a559a2736d43c44d2d0a40c2826ad1d979892b2bc4caa49628e4579d6f91a6d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `289f17df93935948c47e9a50fa47ae12d68d3bd4f253be01d039a87d8733076e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `b25652092b0d62c910ffdfe5d2813ba8153a176be2b99f27ffeccd61f15e31e8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `c4e2ed72b2d73e3d987d57389ef78221eaed0139bcf19bbbf3957a10646d4759` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `2aa439e913ca40fd46f270fb5afce2192806f3447fcb769a330ad033992b6c12` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `d9aa275fc0c520845ac0f9a89e8817157358b416c9605508cb5bdf8d7eca96c2` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `c39a98903ef4d8ab69e4ea32fb4919346a358cc06f095e14d5bfd91a9f3969b0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `856aa9835ee09500e84a0c31d27ce7c881b17daa208502672534fe238ea9b5ee` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `1d0486664497d0039d2fa0baa91995295ed4d2fcdcbb3a77972881ae8863ba1c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `fcc03d4b4633859358937e3537e9d815892c9018bccacb278f0aa3bb3b3a08a5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `1de810b7ca4c4a5a747576594cea0e86cd268a3bd21ec6146a3c762a21998c61` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `58c5f694e46d38294668b875e1a12dccd88a226e571e91cc38079483f79fbf91` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `1cbba67fc7aa4bb4e5c323e2563d8d550f4cda547a4fed78c4e55abcfd2738b6` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `464aff9f496ffa7f1b701629c42ade23da8d026e9e8b7ebe12e14125b9b9e4ec` |
