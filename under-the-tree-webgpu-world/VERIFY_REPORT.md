# Under the Tree verification — round 01

## Changes from v3

This round adds `source/terrain.mjs` and connects it to `source/audit.mjs`.
All five chapters use the same `terrain`, `valley` and `farHills` meshes built once from the locked terrain generators.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Visual fixes in this round update non-terrain scene objects, lighting, framing and shaders:

- `ch1` (`Wall Meadow`) moves to `(11, 25.0, 27)` looking at `(2, 27.8, -6)` to show foreground blue, yellow and purple flowers with the tree and distant wall.
- `ch1` removes the cyan canopy glow in `shaders.js`. It softens the `id == 2` foothills shader seam and lowers the central street rise from 84 m to 44 m.
- `ch139` (`Late Sun`) moves to `(8.8, 30.8, 29)` looking at `(2.5, 27.5, -140)` to frame the trunk on the left third above the valley town.
- `ch139` adds pitched terracotta roofs on outer blocks (`r > 260`), lowers building heights, shifts the sky cooler, and sharpens the diagonal golden sun shafts.
- `extra1` removes the yellow sepia cast in `lightSets[2]` and adds micro-texture on the inner lawn. It adds a circular kerb under the fence and moves parked cars outside the 15 m lamp ring.
- `extra2` replaces the sedan-based launcher trucks with heavy 6x6 military carrier trucks, splayed outriggers, hydraulic lift rams and ribbed four-canister missile pods.
- `extra2` raises the aircraft formations with dotted contrail dashes and tightens city fire cores inside dark smoke plumes. It also softens the searchlight edges and breaks up the circular dirt border.
- `extra3` lowers exposure to reduce milky washout. It reshapes the giant tree into a tall slender trunk with a conifer-like crown, darkens evergreens and enlarges the foreground ruins.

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
| ch1 | 3083 | −0.12 | −699.36 | 0.65 m | 2000 | 20 m |
| ch139 | 3227 | 1.70 | −701.38 | 2.19 m | 2000 | 20 m |
| extra1 | 3195 | −1.00 | −699.77 | 1.03 m | 2000 | 20 m |
| extra2 | 3195 | −1.00 | −699.77 | 1.02 m | 2000 | 20 m |
| extra3 | 3195 | −1.02 | −699.78 | 1.05 m | 2000 | 20 m |

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3615 | 2.365 | 11 | 5.424 | 7.011 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3603 | 1.186 | 16.7 | 3.216 | 4.229 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.0 | 2338 | 0.237 | 33.3 | 0.307 | 0.332 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 42.73/78.42/90.26 | 71.69 | 42.73/78.44/90.27 | 71.70 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 83.21/88.37/51.52 | 84.61 | 83.23/88.34/51.55 | 84.60 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 170.25/174.74/153.96 | 172.28 | 170.16/174.75/153.80 | 172.26 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 64.90/40.13/40.37 | 45.41 | 64.87/40.14/40.34 | 45.41 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 182.10/187.69/180.28 | 185.96 | 182.16/187.92/180.38 | 186.15 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 38.80/85.44/110.33 | 51.74/97.06/135.02 | 42.96/68.17/82.31 | 37.41/63.09/33.42 |
| ch139 | 99.25/100.33/68.47 | 84.75/87.02/61.69 | 84.64/88.59/53.11 | 64.29/77.42/22.95 |
| extra1 | 169.65/180.88/159.36 | 177.71/179.57/170.43 | 162.50/164.68/144.13 | 170.78/173.87/141.26 |
| extra2 | 51.76/37.98/46.57 | 57.89/34.61/34.78 | 94.64/46.78/31.02 | 55.19/41.19/48.97 |
| extra3 | 215.66/219.45/216.63 | 219.38/221.39/219.64 | 199.91/203.95/200.01 | 93.70/106.88/85.22 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 63,402 bytes (27,771 gzip), `dev.html` 78,983 bytes, `readable.html` 77,898 bytes |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 2.365 ms, max 7.011 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 1.186 ms, max 4.229 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 0.237 ms, max 0.332 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `f6e1a11f39b353fb3ae0cdfd7127c9115c15efcc920b56bbd8ac0c4b72c84b55` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `9404d0a3de0a24c4dc67571d8f56548bfe56653a6c30043a98f00b718c3ba854` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `1876fde9299d578aeaa227a2a86a514693a2756b6b2c05385584ae61b33c4666` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `126306a8cb7222d0a59c95653fd42b127b5ecf5235d9d217886f62bd7aeb8588` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `f681c2f284f5b262df2a43eeb1f9008576467d51e381d7af072cabc35c5f47ae` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `e634816163a639f5a48931ccd1b6bcf6c759fb55963b6fa01d59f7e0fddb6386` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `d54a64f78324a75db701a11a6eb5361fe93fcacbc57036358ed48cf75990899b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `5b68b63c905768a6e996fe4397782c96d8e29bd0aac40e086ababc0ee4c53c39` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `8d796c7e3ec971eb029d099ac536f38924e0660bef09926c07b0073974534099` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `a9f61f03ea2f2d440fd13047a4660f39defda2afecf25d4f158471b3430a0145` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `f948945d6ec44de602a7c9f5853dd821026dea16b3b110651b0384d436bc9c16` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `e7364ff4bf759e03b1cb200ce121ce9d426ec0d366bf3d52a65a3760495af3bb` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `b70394529abd6913be6b2ffd5cfff74f5f3d3006cf0ee3d23654ce0eb2b25b19` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `b0fbc4525ca3a43b35cab2cfe0f9bcab57201949a3349fc242cfbdb423c30fef` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `3b001fdcab6cbdee17b8a2478382f0552d2c657c6032746c358540a5725395d5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `0c714d42153901b8b58e55f578bc9b0f3b05d60c3a353b2813d76e5e89184b22` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `7b0744e5a06e8a491fa3b36f04f064ee4f6fa3bd75ac53a89c9236d01b64a7d1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `95a8bb25596487b359b6e9950c79cc785998219163259509dc3087a4d372e209` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `beb0062eb851d15c1431a2910b59330c8030a807032aaae46c14cb9461121bf4` |
