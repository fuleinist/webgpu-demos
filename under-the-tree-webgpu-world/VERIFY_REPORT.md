# Under the Tree verification — round 04

## Changes from round 03

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 04 audited all 30 camera views and all five tour strips. It closed one Major defect and seven Minor defects:

- `ch1` replaces the 80 m × 180 m city hole behind the gate with a narrow entry avenue (`x` in `25..45`, `z` in `-245..-180`). It suppresses only tall spires in the View 1 corridor. Town count rises from 3021 to 3082 and centroid distance improves from 5.10 m to 1.35 m.
- `ch1` lowers flat-sky cloud wash from `0.51` to `0.34` and boosts cumulus contrast against the blue sky. It lowers exposure from `0.285` to `0.258`. Luma (`72.89`) aligns with `ref1` (`70.52`) and stays `9.68` units below `ch139` (`82.57`).
- Shared terrain and city shaders fade high-frequency ground detail (`g.b`), repeating 23 m tile variation (`a.r`) and sub-pixel distant windows with distance. Slope-scaled shadow bias removes contour shadow acne on grazing slopes.
- `ch139` widens the sun-shaft smoothstep (`0.20..0.94`) with a second noise break for softer diagonal rays across views 1 to 4.
- `extra1` adds ball-and-spire finials to every main iron fence post and spear-tip finials to every picket. It adds horizontal floor ledges and sunlit bottom window sills on the European stone houses.
- `extra2` thickens the stealth aircraft contrail dashes (`id=26`) with pale illuminated smoke tint and darkens flat concrete tops on ruined skyscrapers in view 4.
- `extra3` adds grounded diagonal fallen roof beams (`id=9` wood) and varies exposed rebar count and angle. It adds distance-faded vertical cross-hatching on bark and ruins. It also tucks outer giant-tree limbs higher under the lowest whorl.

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
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3615 | 4.459 | 11 | 7.894 | 9.491 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3605 | 2.308 | 16.7 | 8.190 | 15.130 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2346 | 2.354 | 33.3 | 7.588 | 31.535 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 47.47/78.91/88.09 | 72.89 | 47.44/78.91/88.15 | 72.89 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 79.11/86.44/54.45 | 82.57 | 79.06/86.43/54.50 | 82.56 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 163.86/170.27/151.55 | 167.56 | 163.89/170.28/151.66 | 167.58 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 52.37/36.95/39.15 | 40.39 | 52.26/36.98/39.02 | 40.38 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 184.35/190.02/182.69 | 188.28 | 184.41/190.26/182.80 | 188.48 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 50.78/90.99/113.45 | 75.41/118.55/154.24 | 41.83/66.79/67.63 | 21.76/39.31/17.26 |
| ch139 | 102.25/104.60/78.09 | 81.53/84.90/65.46 | 71.28/79.48/51.04 | 61.19/76.74/23.41 |
| extra1 | 166.55/179.64/161.58 | 172.03/175.57/168.59 | 154.57/158.74/138.95 | 162.42/167.19/137.53 |
| extra2 | 41.26/35.64/46.06 | 49.69/31.63/32.86 | 76.47/42.31/29.83 | 41.61/38.35/47.31 |
| extra3 | 227.53/229.84/228.47 | 215.13/218.38/215.88 | 199.44/203.63/199.79 | 95.52/109.19/87.05 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 70,149 bytes (30,595 gzip), `dev.html` 88,055 bytes (35,551 gzip), `readable.html` 86,970 bytes (35,132 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.459 ms, p99 7.894 ms, max 9.491 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 2.308 ms, p99 8.190 ms, max 15.130 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 2.354 ms, p99 7.588 ms, max 31.535 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `6f8a9547ca477c48e1c9b0961c4ee084e6915be699ad1f6d8d5e0f747c2716dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `42c73ec4c179ddf769d50f332763e3a651d09b7d7caf995402996deb2cd9743b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `cce421ca7a0c5656480478aabafd43f492b10f5b8e7362bce515e80b8c4f356f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e4009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `126306a8cb7222d0a59c95653fd42b127b5ecf5235d9d217886f62bd7aeb8588` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `948901160cba854cec64432d8a6ff44021d6fb5e5871974e5d7b6e130529109c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `69552c4b2fb2912782767a5cba0d6373da801e81b6769ef8ffe5302d66653adf` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `f1aaac86a160c26c496a7e2bdab58ead0f89b09f640381e539c3764ebfb00391` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `4b2289440b131d577a16e443f2058edb551f32d639750b2f5d7291dd21700b39` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `c13442e359a14489afc81d5573aae854a0f4893cad5cb2c371a6a0c41e5fceb3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `9ecc5f1cd17dd483af47e87de14499054f862a963078eb2d753ef69e92db3053` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `6211a46d7e4aba5aa6f9779842531a5d4a116370f78149ac7fa5b4c0df693209` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `5f150e676b2efec0c375ac04d9096e22dc69208cd9f09e123f0f9c52dd3362f2` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `06765241e860733b5cefab36ae20c5d4b2b93fcdec409968118b571b1367ef35` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `83d9c978068cb3f44aa5314cdfc37ea4d42ff2240c61b7d03a62e154311ebaef` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `7dcdcd8a88584b368f4a029754b0ee2fed58763578d43104dd865c858c0b5091` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `3444c153596962b8cc39f4c80e648a41452bc24e5fbfaa81a4159fb987924a8c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `ce5923e86bf0b7612b8324edcece30fafca8552a298ca84a464c48bb3b0dec41` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `263cb8d8b09b6c1d7b02cdd07de47c9a94f5cbea83927a42e7baef9618d87e45` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `4a8a5566ea4e9f18c2d4d4501b05d1af998779e8ef51fe077eb60276549024e8` |
