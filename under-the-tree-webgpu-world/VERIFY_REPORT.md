# Under the Tree verification — round 10

## Changes from round 09

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 10 is the final acceptance round. It fixed both non-blocking notes from round 09 and ran all gates from a clean build.
All palette bands stayed within `0.07` units of Round 09 (limit: `10` units).

- Tour look-at overshoot (`world.js`): Updated `spline()` to use C¹ harmonic-mean monotone cubic Hermite interpolation for look-at targets (`j >= 3`). Camera positions (`j < 3`) remain unchanged. Target overshoot fell to `0.000000` across all five chapters, three axes and six segments, removing the `t=15 s` swing in `extra1` and `extra3`.
- `extra1` view 6 label (`world.js`): Renamed `Clock Plaza` to `Spire Overlook` so the label matches the framed European stone town spires and avenue. No town geometry changed.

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
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3610 | 4.884 | 11 | 7.661 | 10.036 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3602 | 3.980 | 16.7 | 8.488 | 11.970 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2346 | 3.821 | 33.3 | 5.548 | 10.458 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 49/81/89 | 74.71 | 49.01/80.83/89.49 | 74.69 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 82/87/53 | 83.86 | 82.28/87.45/52.92 | 83.86 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 162/168/150 | 165.40 | 161.78/168.09/149.72 | 165.42 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 51/35/37 | 38.62 | 50.39/35.29/36.76 | 38.61 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 182/187/180 | 185.37 | 181.58/187.29/180.17 | 185.56 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 53.61/94.40/115.68 | 79.06/122.99/156.63 | 41.23/66.05/67.60 | 22.13/39.89/18.03 |
| ch139 | 104.04/106.44/79.90 | 86.24/86.92/64.19 | 77.09/79.87/45.28 | 61.76/76.55/22.30 |
| extra1 | 166.37/179.44/161.35 | 171.01/174.67/167.96 | 150.35/154.20/135.19 | 159.37/164.07/134.38 |
| extra2 | 38.78/33.08/42.28 | 48.68/30.25/30.73 | 74.64/41.44/28.91 | 39.46/36.38/45.10 |
| extra3 | 221.65/224.56/222.58 | 214.86/217.85/215.35 | 198.91/203.22/199.10 | 90.90/103.53/83.66 |

## Per-chapter view labels

| Key | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| 1 | Wall Meadow | Late Sun | Memorial | Night Siege | Giant Tree |
| 2 | Flower Slope | Trunk Valley | Iron Fence | Launchers | Broken Walls |
| 3 | Outer Gate | Town Crest | Vintage Cars | Air Raid | Mossy Rubble |
| 4 | Wall Walk | Market Roofs | Stone Streets | Burning City | Lost Streets |
| 5 | Valley Aerial | Basin Aerial | City Aerial | Fire Aerial | Ruin Aerial |
| 6 | Hill Crest | Grove Edge | Spire Overlook | Smoke Towers | Conifer Slope |

All 30 labels are unique across the five chapters.

## Gate results

| Command | Exit | Notes |
|---|---|---|
| `npm run build:dev` / `npm run build` | 0 | `index.html` 78,804 bytes (33,812 gzip), `dev.html` 98,746 bytes (39,172 gzip), `readable.html` 97,661 bytes (38,753 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.884 ms, p99 7.661 ms, max 10.036 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.980 ms, p99 8.488 ms, max 11.970 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 3.821 ms, p99 5.548 ms, max 10.458 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `4c47e30a9978baeddc5e6e1a8ceaf185e4588e3b078d6508ec6c2ba00b596dc7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `bb34aec6f8c2610b579848c088f7fcf4b7fd98bdd956556df010d3b2495b8a3c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `cb34c876e263b22faf1387cab70e7a89fde2a5ddc84b01cfc47228ca29fe60bd` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `5425b40b14a9b63f351fb1625992458c7ba4470d01387d8a435534f0ad79f2a0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `a318098221cac8f989016262ab3e23fd1e5d33949974e5155e8d3b40ef6c5f9f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d2a67176d2e8c92f8ffbd24d0e531052d5117cfbe25609f65f2fe83d602b6a07` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `08480c604793a2db823ac4ce8a7794f227173e5888dd5900bb837630553172d3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `dc3f498b164a1ed15d53b8f38194d98b205fea82cc13ab9c2de2d1dbcd89721c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `42a3737a5096189f20ca8e4a5e1095dd67723b706ac24a1e8a9558e49e916566` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `c8def01f5480748bbe8f57e0d74cb363714671572c62f8f3d092e6c7e1359179` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `e6ae3e93f4968d74526902edb81d9c7b011ab352ec3e2e1dd8b1d45c5e2f7513` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `2a601469bc9498b42e40d6cde8e1a1c571d182ada8a7890835fc922156f73020` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `33f34c22d1dfb603a6c3f2c8408556031317bbd0991219d847f3730cb5f98b3f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `4aa4817c305250ff37227cfc8e3e30d79e4a693ca0c8398e93babd821e40ee5c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `a440d74b6947541b55c80cd6bfdc9b18768d350c15e28f5f76c7497d5eaa2863` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `00eb52e6002b8f615e3392d9e8feeaf001d64909516529908b094a778c844cdd` |
