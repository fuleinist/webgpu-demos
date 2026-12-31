# Under the Tree verification — round 07

## Changes from round 06

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 07 completed a micro-polish sweep across all five chapters against `ref1` to `ref7`:

- `ch1`: Sharpened sky-to-cloud contrast and distant blue saturation in `dome`. Enriched foreground flower colour separation and raised near-camera light floor from `0.22` to `0.28`. Sharpened ashlar joint lines and buttress tonal separation on the distant wall (`id=11`, `id=12`).
- `ch139`: Broadened valley roofline height variance and added extra belltower steeples inside 310 m using `hash`. Split golden sun shafts into sharper diverging beams with `pow(shafts, 2.5)`. Added a warm golden haze gradient across the low valley floor.
- `extra1`: Added two cast-iron and timber memorial benches along the outer plaza curve. Sharpened radial flagstone bevels and added dark mullions and slate-to-zinc roof colour spread on stone houses.
- `extra2`: Increased billowing smoke contrast with warmer fire-lit cores and tighter ember size spread (`0.38` to `1.68`). Widened aircraft wings, tailplanes and contrails and added a subtle lower fire glint on `id=25`. Added cab mirror brackets, rear grab rails and twin whip antennas on both launcher trucks.
- `extra3`: Deepened moss colour pockets and stone hatching on foreground rubble and concrete ruins. Added stepped parapet shards and diagonal gable remnants to ruin bays. Added a seventh apical whorl and per-tree droop variation to conifers.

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
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3611 | 4.894 | 11 | 7.811 | 10.205 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3606 | 4.003 | 16.7 | 8.182 | 11.418 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2344 | 3.742 | 33.3 | 5.376 | 17.112 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 49.15/81.07/89.61 | 74.90 | 49.15/81.04/89.69 | 74.88 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 82.50/87.60/52.98 | 84.02 | 82.47/87.60/53.02 | 84.01 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 163.58/169.99/151.32 | 167.28 | 163.61/170.00/151.45 | 167.31 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 51.78/36.00/37.55 | 39.47 | 51.65/36.03/37.41 | 39.45 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 180.92/186.94/179.22 | 185.10 | 180.99/187.16/179.32 | 185.29 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 53.67/94.52/115.76 | 79.26/123.23/156.86 | 41.53/66.48/68.08 | 22.12/39.91/18.04 |
| ch139 | 104.04/106.44/79.92 | 86.42/87.11/64.31 | 77.36/80.06/45.39 | 62.07/76.79/22.46 |
| extra1 | 166.55/179.63/161.57 | 171.80/175.40/168.54 | 154.29/158.46/138.80 | 161.80/166.53/136.87 |
| extra2 | 39.16/33.40/42.66 | 49.24/30.41/30.76 | 76.96/42.28/29.14 | 41.26/38.03/47.10 |
| extra3 | 221.67/224.58/222.59 | 214.95/217.94/215.41 | 197.50/201.94/197.68 | 89.85/104.19/81.61 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 74,228 bytes (32,202 gzip), `dev.html` 93,763 bytes (37,456 gzip), `readable.html` 92,678 bytes (37,037 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.894 ms, p99 7.811 ms, max 10.205 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 4.003 ms, p99 8.182 ms, max 11.418 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 3.742 ms, p99 5.376 ms, max 17.112 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `535d0c153d9305aeb3e5eb5752b10265990f9f17dcca5845782ea19346959347` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `d6f0e44aa12ba77fa90689249035692548f3019cad562e7586188f9cd8dfa41c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `e13fbe36fe84a8eb17462678224f76a0a5a1889e5311d2f76bf1b7866fc7d847` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e4009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `27126fd209f6bd79345b425896a31b6fcdaeabdfb1eeb6b0fcfde1ef67e9733e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `8a3a3dc9d6e3e78b11a86f9b67e168d10cc1bd2c100f53a1e483585f0c824970` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `6da26b158fecb6029247120fdf01d75935e2c339f15e0680fb8cc038eac7c3a1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `1e95c73852659a929add721f045925b6773e71c81f158f10e0cf3cacf741a0a1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `c35e46d379098cdce4e0fa135f05a0260f58a3e3bed6ba7fbba682bb0134f60a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d79edf4071622abbb17ec2b2208d7817b9cb3ea7416fca9829bd7b3ee0c3dc3e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `3beaddcef1dc1790d456b243c0eeaf42ef90b175e8a23b2053b6cc681dbb659c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `83c8378a8ed6019003c16978bb24241d0229ad10d88116a552d30f913e58aca1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `6458e4bafcc259d63f8d08365d5e6951f613eeecea71cba029af46a0f066628d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `f8103e2071cdc233ec7a82a3e65719b7badc665c032a60a5938c7fdbf6138d64` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `ed66c0aa6cc90d9d25c8c8397493eef9a8ea87ecec6e57bcb6d4778982668947` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `32af01f620966d252ab922b0e4e6d7d0fe597a2cf4ffe8a019d1b38834a170a8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `28e1ab818d02b4240dd94066ff443a23bcb381717288529e9fdbcfe74c148fc4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `efb3c9038e152f70cff527217b192a64854ef650d4862909ed6d087b2d162c6a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `c8796b45952f3c23ee30dd88d541dc7a958478d4d951f09f78abedce4fbcf218` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `6f38d01fb8e01c6cc5c812ca47f01465507be02d81a26f325acd8dca27a9774f` |
