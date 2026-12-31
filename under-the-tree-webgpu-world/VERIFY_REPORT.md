# Under the Tree verification — round 09

## Changes from round 08

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 09 checked views 4, 5 and 6 at full resolution.
It also checked all five 60-second tours, frame pacing, chapter switching, URL overrides and bundle sizes.
All palette bands stayed within `2.00` units of Round 08 (limit: `10` units).

- `ch139` tour clearance (`world.js`): Moved `Trunk Valley` to `(12, 29.0, 15.5)` and `Town Crest` to `(16, 56, -195)` so the tour clears the lower oak branch (`minTreeR` rose from `4.65 m` to `11.99 m`).
- `extra1` tour and framing (`world.js`): Moved `Vintage Cars` to `(-20.0, 27.5, -22.0)` looking at `(-2, 24.2, -12)`. The tour now orbits outside the fence and lamps (`minLamp` rose from `1.05 m` to `7.68 m`, `minTreeR` from `5.71 m` to `22.42 m`). Moved `Clock Plaza` to `(118, 79, 32)` to remove the bottom-left summit paving sliver.
- `extra3` tour clearance (`world.js`): Moved `Broken Walls` to `(21, 27.5, 20)` and `Mossy Rubble` to `(-26, 29.0, 18)` looking at `(-4, 29, -2)` so the tour clears the ruined wall bay (`0` AABB hits, `minGroundClr` rose from `2.65 m` to `6.50 m`).
- `extra3` valley town surface (`shaders.js`): Switched flat `id=24` town ground UVs to `p.xz` and faded `hatchR` on flat faces (`n.y > 0.60`). Blended valley streets toward moss beyond `r=75 m` and weathered flat `id=16` roof tops (`n.y > 0.75`).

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
| ch139 | 3656 | −1.57 | −700.55 | 1.66 m | 2000 | 20 m |
| extra1 | 3757 | 0.62 | −683.87 | 16.14 m | 2000 | 20 m |
| extra2 | 3198 | 0.58 | −700.91 | 1.08 m | 2000 | 20 m |
| extra3 | 3136 | 1.42 | −700.10 | 1.42 m | 2000 | 20 m |

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3613 | 4.770 | 11 | 7.958 | 13.990 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3607 | 3.946 | 16.7 | 8.273 | 12.624 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2348 | 4.119 | 33.3 | 5.222 | 10.424 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 49/81/89 | 74.71 | 49.02/80.83/89.50 | 74.69 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 82/87/53 | 83.86 | 82.29/87.44/52.93 | 83.85 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 162/168/150 | 165.40 | 161.78/168.09/149.72 | 165.42 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 50/35/37 | 38.62 | 50.37/35.28/36.78 | 38.60 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 182/187/180 | 185.38 | 181.59/187.30/180.18 | 185.57 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 53.62/94.40/115.68 | 79.08/122.99/156.64 | 41.24/66.04/67.62 | 22.13/39.89/18.04 |
| ch139 | 104.05/106.42/79.91 | 86.25/86.92/64.20 | 77.11/79.86/45.30 | 61.75/76.55/22.31 |
| extra1 | 166.37/179.44/161.34 | 171.02/174.66/167.96 | 150.35/154.20/135.19 | 159.40/164.06/134.40 |
| extra2 | 38.80/33.07/42.33 | 48.68/30.24/30.74 | 74.57/41.44/28.93 | 39.44/36.37/45.11 |
| extra3 | 221.66/224.57/222.59 | 214.87/217.86/215.37 | 198.92/203.22/199.11 | 90.91/103.53/83.66 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 78,661 bytes (33,707 gzip), `dev.html` 98,552 bytes (39,050 gzip), `readable.html` 97,467 bytes (38,631 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.770 ms, p99 7.958 ms, max 13.990 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.946 ms, p99 8.273 ms, max 12.624 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 4.119 ms, p99 5.222 ms, max 10.424 ms, 0 errors |
| Five chapter `pose_1` captures | 0 | All five exited 0 with 0 errors |
| `node source/test.mjs index.html` | 0 | 5 distinct view sets, 0 errors, 0 network requests |
| `node source/controls.mjs` | 0 | Desktop and touch passed |
| `node source/hours.mjs` | 0 | Exited 0 |
| `node source/terrain.mjs` | 0 | 5 identical SHA-256 rows, 3 meshes built |
| `node source/audit.mjs ...` | 0 | Terrain parity, town counts, centroids, 30 labels, tree heights, bundle size, profiles, luma and RGB checks passed |

## SHA-256

The table excludes this report at `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md`.

| File | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `7572bada4bf843ce99d2d8a35433a04c0353bb5df651ab08d21b8ff4757d7f16` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `34513bdfbeb7bb544a3d4f12a044d22157c5d015aab9ccb9343cfd991dc5669f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `63534988a9cb7a3a9600ee71294b342e5af72dc2713fa0ec7a47f8bf7bea6b95` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `27126fd209f6bd79345b425896a31b6fcdaeabdfb1eeb6b0fcfde1ef67e9733e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `8a3a3dc9d6e3e78b11a86f9b67e168d10cc1bd2c100f53a1e483585f0c824970` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `3e875ff4cb6706c039bfec7725350b02316d9f92cb840e4645b75555fa085b84` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `f0eafa8b12bf6266f22b9c5587c1df0fa251363534ccc6ace06786e674c08180` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `c83d49e9e93fb7c446bd637c5d4048ded4605676b83c7be631464902b1560cac` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `00b93bae72bbceaeb4d9645e8200dff9d4f9d151e21de15eb6c3b1e86012d10c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `960d545735dd796fd14be51a0d9b1181814406a3345a706f65eb8c5c0337d9d3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `53f2a86e4486a979f5780ca3bc537734a51e60048fe1644df1f63134f7d69065` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `9fa020fd23ef823306be3466043a21f501a7bd8b4443ae0d8ff49f5e50f9a707` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `f0680d3f3425778061d8842d641274d9c025ac2860bced0c88296190b5ee9a71` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `d7a3134540f62f9a5a380a20cad4b6622bc6878856b8d6686916b3cb15b2ac03` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `e5de00166ba0c4f409a495b2e867f947158e533df53f4f7cce3294dba7fb971a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `d4fd7a040277fbc45205b90c4b8fa3b0f6ee2455f56aab0820fc61386d52768e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `3c047a46fbe52588942c0ed47d5c2e5ca8ef9ca1c4b80fc2a5788889381626c8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `1e6dd99f390bce0f9be411c50b8eadda057a4caa59f99549c4cc38419c9ef323` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `99436154f78959a2f8d86bece269dff8f06de95cf7ee87ba0359ee817f321a08` |
