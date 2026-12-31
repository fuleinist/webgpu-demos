# Under the Tree verification — v3

## Changes from v2

All five chapters now share one aligned valley geography centred on `(0, -700)`.
This build removes the old small town at `(0, -170)` and the near-hill building ring (radius 32–75 m) from `extra1`, `extra2` and `extra3`.
All five chapters reuse `town(ch)` and draw the unified far mountain ring (`farHills`) and `foothills()` mesh so the valley town never intersects the inner ridge.
The wall remains in `ch1` only. All five tree heights stay 18, 20, 20, 26 and 42 m.

In `shaders.js`, `lightuv(p)` and `shade(p)` now use the wide valley shadow map (1440 m around `(0, 40, -610)`) in every chapter.
The `extra2` particle shader (`motes`) adds 1,600 valley-town smoke columns and fire flares across `(0, -700)`.
The two `extra2` aircraft formations rise from `y = 42` to `y = 53` and sit symmetrically over the valley.
Outer blocks (`r > 260`) in `extra1` receive warm slate roof tops.

This build lowers fog density in `extra1` (`0.006` to `0.0014`), `extra2` (`0.009` to `0.0016`) and `extra3` (`0.004` to `0.0011`). The high v2 densities hid 94–99.8% of the town at 700 m.

Each chapter now defines six unique named views (30 total) and its own 60-second closed Catmull–Rom tour spline.
The aerial view sits at index 4 (key `5`). An elevated side view sits at index 5 (key `6`) so the spline clears the hill.
The `#views` `<select>` rebuilds its six options when the chapter changes. The HUD shows the active view label (or `Tour` during playback).
Free-roam collision bounds expand to `[-900, 900]` in X, `[-1250, 260]` in Z and `[0.56, 400]` in Y so town and aerial views never snap back to the hill.

## Aligned valley town counts and centroids

| Chapter | Buildings | Centroid X (m) | Centroid Z (m) | Distance from (0, −700) | Minimum buildings | Max distance |
|---|---|---|---|---|---|---|
| ch1 | 3083 | −0.12 | −699.36 | 0.65 m | 2000 | 20 m |
| ch139 | 3227 | 1.70 | −701.38 | 2.19 m | 2000 | 20 m |
| extra1 | 3195 | −1.00 | −699.77 | 1.03 m | 2000 | 20 m |
| extra2 | 3195 | −1.00 | −699.77 | 1.02 m | 2000 | 20 m |
| extra3 | 3195 | −1.02 | −699.78 | 1.04 m | 2000 | 20 m |

All five chapters exceed the 2,000-building minimum and centre within 2.19 m of `(0, -700)`.

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3614 | 3.334 | 11 | 6.139 | 9.956 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3605 | 2.799 | 16.7 | 7.570 | 17.116 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2344 | 2.591 | 33.3 | 9.476 | 18.830 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 37.78/73.94/83.57 | 66.95 | 37.13/74.46/82.70 | 67.12 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 82.05/87.30/52.79 | 83.69 | 81.29/87.84/51.86 | 83.85 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 191.48/173.11/123.39 | 173.43 | 190.67/173.65/122.45 | 173.57 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 69.03/39.66/38.52 | 45.82 | 68.28/40.19/37.57 | 45.98 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 207.44/216.09/207.79 | 213.65 | 206.96/216.55/206.50 | 213.78 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 50.77/100.16/145.45 | 33.60/62.06/87.21 | 35.01/72.77/58.50 | 31.74/60.77/43.13 |
| ch139 | 114.86/112.42/87.60 | 92.37/92.67/62.64 | 60.72/72.26/34.52 | 60.23/71.85/26.39 |
| extra1 | 196.65/183.05/135.45 | 192.23/177.38/141.85 | 186.14/164.54/110.71 | 190.91/167.48/105.57 |
| extra2 | 52.83/37.02/46.43 | 66.74/36.09/35.29 | 103.37/47.72/27.83 | 53.17/37.80/44.55 |
| extra3 | 232.29/236.45/233.53 | 231.63/234.26/231.59 | 220.31/226.74/222.66 | 145.52/166.91/143.40 |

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

## Gate changes and results

- `source/audit.mjs` now checks all five town counts (≥ 2000), XZ centroids (≤ 20 m from `(0, -700)`) and 30 unique view labels. All existing thresholds stay unchanged.
- `source/test.mjs` now checks five distinct six-label `#views` option sets while cycling chapters and checks the HUD view label format.
- `source/controls.mjs` now checks the new `extra2` and `extra3` hero coordinates, verifies `#views` rebuilds on chapter switch and checks tour movement relative to the walked position.
- `source/hours.mjs` runs unchanged and exits 0.

| Command | Exit | Notes |
|---|---|---|
| `npm run build:dev` / `npm run build` | 0 | `index.html` 60,906 bytes (26,775 gzip), `dev.html` 74,875 bytes, `readable.html` 73,790 bytes |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 3.334 ms, max 9.956 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 2.799 ms, max 17.116 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 2.591 ms, max 18.830 ms, 0 errors |
| Five chapter `pose_1` captures | 0 | All five exited 0 with 0 errors |
| `node source/test.mjs index.html` | 0 | 5 distinct view sets, 0 errors, 0 network requests |
| `node source/controls.mjs` | 0 | Desktop and touch passed |
| `node source/hours.mjs` | 0 | Exited 0 |
| `node source/audit.mjs ...` | 0 | Town counts, centroids, 30 labels, tree heights, bundle size, profiles, luma and RGB checks passed |
| Second build SHA-256 check | 0 | `index.html`, `dev.html` and `readable.html` reproduced byte-identically |

## SHA-256

The table excludes this report at `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md`.

| File | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `e8f0e732c2144814be1576497cf21b8b252bd81779fd746fc6563151accc8869` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `ccba56425ba10b9144bafdd9b051a2de22efac3456b64ad80a265e3c5da12dc5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `bedf86c83ba04c35b22261b95424c7aff8001f242c35fae4e1de857f7e8d367b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `4fff90fcfa4db09dbb0654ef18de6ef74ee5a417cc94cffa87d6c9981d423473` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `68fd4a8438df6a1a8f14e4d31430d01b34e1fae63fbb81fa5bb7bd4d7b561804` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `7de1660044e3c65b927abf569a1a259148b4a4a522a59d381bee6dc115f1a7ab` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `443b2c091121308ab793e7799c5c78cbfc329e5b7f961a88817fc957bf6518fe` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `19ea8a9f6f56d1972f94c2c93f677c49f1d54c8f20016718b714aafc40b3eda4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d9a06cc4f826eb8e20759ab96a7bf17771d91ba039536ff5feb1060a01effd0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `7adb20ab271377a01a275db51e0b4b4d5c2ab5c82628ed65e7011aec47731e45` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `62e696b465d88b117ddb6f5ccc939252f3a084ee60522cb509d34a9e39258228` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `37aea6a6c89002c6eae58f79a3a36ffa339790477693a8fcb1a743c31e358398` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `6772d7f2ea9bd1e08d8f598709bd23edc73d2979ea689dcd1d5345639d364122` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `5bf70647ae089509d35aa079c0ff80afabbd917502e2ce210d9d762dfe459417` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `5cb27857db8e05bec453d7f01f54499094b7da988fca3c78b66d21f444db4478` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `0da0c59dc9a5256e6409b743d6f2f89f70feb2a0e9161c7e4507f16985219814` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `f0e10171cd0e22f512569cf3315a4cf8f19ceb532ad7ea498af3aa208b5ea286` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `7a88b3e2b2e644a56fda34f6653e8ef262f14c7d5530efa6a9488c2002cc2009` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `1b122702d66448c9cad96730442dc7652567ec0c01e06cfa8eeecad6b05adfac` |
