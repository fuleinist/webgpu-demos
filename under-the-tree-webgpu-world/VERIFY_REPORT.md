# Under the Tree verification — round 06

## Changes from round 05

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 06 checked cross-scene consistency across all 30 views and audited the hero frames at full resolution.
It closed the remaining Minor defect from round 05 and one ember-size polish item:

- `extra3` replaces the vertex-shader oak-to-redwood warp with a separate un-warped `redwood()` mesh (`giantTree`). `scenery(p)` draws `giantTree` when `chapter === 4`. It builds a fluted columnar trunk, 15 buttress roots and eight tiered spreading bough whorls. It has 279028 vertices, 144360 triangles, 68180 leaf quads, exact height 42.000 m and maximum leaf edge 0.314 m. This removes all stretched `id=10` leaf shards in views 1, 3 and 6.
- `shaders.js` removes the `extra3` vertex warp on `id=8` and `id=10`. It keeps only gentle wind sway on `id=10`. It also tightens `extra2` foreground ember size (`0.55 + pow(e2, 3.8) * 1.55`) to prevent oversized oval embers in view 4.
- `terrain.mjs` adds a `giantTree` stub alongside `works` in its `scenery(p)` sandbox.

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
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3601 | 4.773 | 11 | 8.146 | 9.759 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3602 | 3.965 | 16.7 | 8.003 | 11.296 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2343 | 3.842 | 33.3 | 5.110 | 9.182 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 47.99/80.11/88.87 | 73.91 | 48.04/80.08/88.86 | 73.90 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 80.95/88.26/55.96 | 84.37 | 80.90/88.24/56.01 | 84.36 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 163.89/170.29/151.58 | 167.58 | 163.92/170.31/151.69 | 167.60 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 52.09/36.75/38.96 | 40.17 | 51.97/36.78/38.82 | 40.16 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 182.04/187.78/180.35 | 186.02 | 182.10/188.01/180.45 | 186.21 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 51.66/92.80/114.54 | 76.55/121.01/155.67 | 41.85/66.90/67.68 | 22.08/39.62/17.54 |
| ch139 | 105.92/108.29/81.40 | 84.80/88.02/67.93 | 71.68/79.84/51.25 | 61.21/76.82/23.46 |
| extra1 | 166.53/179.62/161.55 | 172.03/175.57/168.60 | 154.63/158.78/139.01 | 162.49/167.25/137.61 |
| extra2 | 41.25/35.63/46.05 | 49.34/31.50/32.86 | 75.97/41.91/29.21 | 41.33/38.10/47.18 |
| extra3 | 221.67/224.58/222.59 | 214.96/217.94/215.42 | 199.51/203.63/199.71 | 92.27/105.90/84.08 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 72,125 bytes (31,475 gzip), `dev.html` 90,962 bytes (36,496 gzip), `readable.html` 89,877 bytes (36,080 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.773 ms, p99 8.146 ms, max 9.759 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.965 ms, p99 8.003 ms, max 11.296 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 3.842 ms, p99 5.110 ms, max 9.182 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `f676900c644922641db06b5891cf27c797fac0469628f95f9f1a7c619de4235d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `33815830a53db68ecf188dd19d2eb27b724f09bc1874e3a986cb43006c864943` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `c09a829c0792aa8505da6ee2e677b9b643e2446c2a5051fc3f1bd9ffa36925a3` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `c77a8b1fc4eb449f98fc259fe1faa09014d97986ecea4092fe06ce2360647769` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `2a17eb1d051a7835ea497475ca23be22fa5310379520f0fb7bab45c57decf873` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `a03f5e88118a0c9fecb132a93beaac191f60ecbca5589a29b0715ff842df32dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d91a2c3769d89a6b7821563631722a7d158a5a0344a7dc2c208a6b22a4d6bac6` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `d8aec509fd17d54e6e614199b652ff556ecea6faa7c7fd2dc89ef74deb55fe35` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `c6e3badb82520f4c5302c46e06d34d0721b1e621cd2e00dde1cefb477f159ca8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `d294b9f82b1dc50e4f140ea278489660165fc9ce456d8e8fec320da14fbadc4b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `1fc85ea5d698206a29efdf0dad5e39446598083ae17b120714a4271a7db0d7c1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `61f054e02601757e69469ac8e7655acabd4c682a8471e0def79eafe41801f9f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `f1661159d6a4c139510b35d1f9dd7a2ffe9e484e1daee32d2592752bc378cae7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `24345b42dde7ce41e83b029ceb8f16a857744516ded93f54108b74432d30e067` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `1bdeaef716867be5d0dac4985db60d453c28864f216190190cffdb706b3a1c20` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `6ae0cee73cb4aaa1c2746b02987f1a1f0e4397ab03095ee5629b98491c5e1ff4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `964d81601393b501d53396abba3b33d2bb0476e6fe648c414099e3a45f3a10b3` |
