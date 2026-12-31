# Under the Tree verification — round 03

## Changes from round 02

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Visual fixes in round 03 close all four Minor defects from round 02:

- `ch139` increases the frequency and noise break of the diagonal sun shafts in `shaders.js` so multiple soft golden rays slope across the upper-right sky. It raises exposure in `main.js` from `0.44` to `0.48` so overall luma (`82.41`) tracks `ref2` (`84.19`) and clears the separation gate against `ch1` (`73.42`).
- `extra1` moves the left vintage car from `(-18.0, -18.8)` to `(-14.8, -12.2)` with tangent yaw `-0.88` on the high stone plaza. All three cars sit in open lamp-post sightline gaps clear of the trunk and fence rim.
- `extra2` raises the two searchlights to `lensY` `26.2` and `25.9` on tapered steel tripod towers with cross-bracing, U-yoke cradles, armored drum housings and recessed glare shrouds. It moves the right tower to `(-9.8)` in Z so both dark housings silhouette cleanly in front of the fire plumes.
- `extra3` lifts and pulls inward the outer bark limbs (`r0 > 0.95`) inside the giant conifer vertex shader. No thin bare branches appear beneath the lowest green whorl.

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
| ch1 | 3021 | −2.09 | −704.65 | 5.10 m | 2000 | 20 m |
| ch139 | 3637 | −3.68 | −701.06 | 3.83 m | 2000 | 20 m |
| extra1 | 3757 | 0.62 | −683.87 | 16.14 m | 2000 | 20 m |
| extra2 | 3198 | 0.58 | −700.91 | 1.08 m | 2000 | 20 m |
| extra3 | 3136 | 1.42 | −700.10 | 1.42 m | 2000 | 20 m |

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3613 | 4.310 | 11 | 6.622 | 10.756 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3603 | 3.066 | 16.7 | 8.105 | 20.578 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2344 | 0.373 | 33.3 | 1.963 | 2.237 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 42.48/80.41/95.28 | 73.42 | 42.48/80.41/95.28 | 73.42 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 79.06/86.22/54.59 | 82.41 | 79.06/86.22/54.59 | 82.41 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 163.30/169.80/151.17 | 167.08 | 163.30/169.80/151.17 | 167.08 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 51.50/36.67/39.04 | 39.99 | 51.50/36.67/39.05 | 40.00 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 184.30/189.95/182.65 | 188.22 | 184.30/189.95/182.65 | 188.22 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 41.97/91.29/124.56 | 61.43/117.33/166.56 | 43.33/70.80/71.93 | 23.17/42.22/18.06 |
| ch139 | 103.21/105.46/78.89 | 81.87/85.14/65.65 | 69.99/77.76/50.51 | 61.18/76.52/23.31 |
| extra1 | 165.96/179.28/161.03 | 171.38/175.02/168.06 | 152.70/157.03/137.76 | 163.13/167.89/137.84 |
| extra2 | 41.13/35.47/46.02 | 49.09/31.37/32.75 | 73.96/41.58/29.87 | 41.83/38.27/47.56 |
| extra3 | 227.46/229.37/228.29 | 214.89/217.99/215.60 | 199.46/203.48/199.86 | 95.41/108.96/86.86 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 68,388 bytes (29,888 gzip), `dev.html` 85,789 bytes (34,697 gzip), `readable.html` 84,704 bytes (34,279 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.310 ms, p99 6.622 ms, max 10.756 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.066 ms, p99 8.105 ms, max 20.578 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 0.373 ms, p99 1.963 ms, max 2.237 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `6884b54002ba56e6022060526b7e436877eda107b323866981e5542b44da4843` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `d3bba9dcdd5fb9b017d9a8c292c2cb2ee8a6e7b1aea814b833d452466e523a56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `ba2d64bc5c13b0a7019b0c30400e620ef1a2944486b690d7357bca356559bda9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f1009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `126306a8cb7222d0a59c95653fd42b127b5ecf5235d9d217886f62bd7aeb8588` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `b15d24bf7948ca9b97fe14a3d6926afe9f10890c4b9df119cc10f6d00c4d12ff` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `109e8eaf940876afd350330cdd643110a2a8eb533ad5bab74b9095a61467db92` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `6d4ec5b983d61eefc4f75d9a4d80d167ff1fa1eeed49f80e5ef251032e826908` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `b741cfbe69f06634047204b3e7b544a41e302b7b6ada2c8f80ea66a491065ce6` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `e0c45c1a5f2acd733ab678afaafc3a1844aec19f82340bc24a5b3ac7fe4fa8c8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `f41e92554851b4a70e3d41652016205e570b0bcf62516cafddaa843725938b05` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `a95b142231abb78fd0696a4cd8f5affb9825ec718e136a6ac21ff867e16fd8d3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `b17318c83576b925fbfb3b6594f001082b395a3e7b1a7a43e3c7604d5609f967` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `deed16bee675623f76f873be859b9d2c34407b42c2f6465d41de7c967d912976` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `7b3b3de600408961605eee44d37b85c7e78b9493be662062149b602f0ac68144` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `fad2a6c4fae76049fdb712e1dd6a11d06efa339f160e5328fa09ff7bcd16a213` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `f3f531c225f5cd025e2b1ce92eaa70d4ca8c564a1994d614af379e9803293924` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `0679e54412a078ab0a7ea0bd994fffcff9abf338648b08ea489b8ab491a03ea1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `ba9478db5d08506748738c7e2aa2c21ca96183c7fe7a7ba6e24b305fbbcaba66` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `61cde3208ec88f92080ee210795e28a8130133955bd77ab390532ae3c780574d` |
