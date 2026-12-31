# Under the Tree verification — round 02

## Changes from round 01

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Visual fixes in round 02 update scene props, framing, lighting and shaders:

- `ch1` (`Wall Meadow`) moves to `(14.5, 21.6, 29.5)` looking at `(1.0, 27.0, -8)` so the hillock slope reads clearly. It clears the gate corridor so no townhouse block peeks through.
- `ch139` breaks up the straight dark city avenues. It varies block widths, heights and roof tones by hash, cools the sky clouds, and changes sun shafts to soft diagonal noise-broken streaks.
- `extra1` moves all parked vintage cars into open lamp-post sightline gaps seated on the terrain. It lowers and rounds the hedges, raises the stone kerb blocks, and replaces the grid paving with radial stone courses. It adds corner turrets and stepped parapets, reduces fog, and adds a pale sky gradient.
- `extra2` darkens military cab paint and adds normal-based fire rim lighting. It varies ember size, brightness, color and drift as crisp sparks. It adds grounded searchlight emitters at the beam origins and offsets the two launcher trucks with yaw and tilt.
- `extra3` reshapes the giant tree into five ragged horizontal redwood tiers in the vertex shader while keeping the 42 m height and audit gate. It tucks branches inside the crown and pulls edge leaves inward. It scatters valley ruins by hash with multi-axis tilt, and adds slight lean and a second sub-tier to conifers.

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
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3614 | 4.048 | 11 | 7.505 | 13.558 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3605 | 3.131 | 16.7 | 8.799 | 15.100 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2345 | 2.447 | 33.3 | 9.897 | 18.893 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 42.47/80.41/95.28 | 73.42 | 42.47/80.39/95.29 | 73.41 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 78.73/85.23/54.44 | 81.63 | 78.68/85.22/54.48 | 81.61 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 163.42/169.95/151.24 | 167.21 | 163.47/169.96/151.36 | 167.24 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 52.12/36.92/39.25 | 40.32 | 52.02/36.95/39.10 | 40.31 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 184.26/189.90/182.61 | 188.18 | 184.33/190.14/182.71 | 188.37 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 41.97/91.30/124.40 | 61.39/117.29/166.57 | 43.34/70.79/71.99 | 23.19/42.19/18.19 |
| ch139 | 106.62/108.32/81.41 | 84.27/86.76/66.56 | 66.31/73.62/47.78 | 57.51/72.19/22.19 |
| extra1 | 166.25/179.28/161.36 | 171.48/175.06/168.21 | 153.08/157.59/137.95 | 163.06/167.91/137.91 |
| extra2 | 41.13/35.49/45.87 | 49.55/31.74/33.05 | 75.87/42.23/30.16 | 41.51/38.33/47.33 |
| extra3 | 227.53/229.83/228.47 | 215.04/218.25/215.76 | 199.31/203.49/199.65 | 95.44/108.98/86.94 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 67,792 bytes (29,692 gzip), `dev.html` 84,772 bytes, `readable.html` 83,687 bytes |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.048 ms, max 13.558 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.131 ms, max 15.100 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 2.447 ms, max 18.893 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `810b3f62a67e99ba564768205dda87a96eed3fc8d262831b9ec191204bd45a6a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `fc5a1b89b0ee887c913617e240f78b627542ec91bf4524e58af0a976ca0908e7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `465599d63c1ba4c9e38aa5ee8053afa0218af2c1b689956652013be3f6615832` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `76262353a2c4b47f2437bb0a20f198db487fe17f4a0efd81ac698d007b442f9e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `57c5915284c8da4ea7fb59a74b50672416c68b31363052dffd08e4928ddea452` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `7b1966fade7ff9b1c7273132332211d2b72c88db3f90d523f3ac9517ec522a6b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `7882471d87618b9cd97a55326349322ccb01d921d7af2794b1b167bc9d7d9880` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `053af2f70d5d7e096f9bd71254a49ddbd3078805d01c9ae62f540aa70d8ce06e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `7f25c6bc5cff22cc38c96514da08038f9c300825fca7e984293bfd37940f2961` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `525d082d0a39348e1f6f581771aec86f5bbd64e2375eadcfe469f4f4b7a484c0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `207ec97fc7840836341951d8444712d604f2c877ad780158385d79e0e992cc69` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `1f78700a55fd0628699c8f681dc00f66773df59dc19ada6943728524cb908bde` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `f7448a184112076d3eac0d01c7b36f392f5218591d730340af886deb3662c30c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `e69d2624b23e29f9e5218dd040b065fddc0a658cbf5a6f2f45b77341025b5fbe` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `2295853832b535b9f6c55bd601b874b4fcba48fd37dc8bc7271574fc3a35d48d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `4e160b6df8fe307f21d04762b681c69dcb5a56c1b66c4ac741ac5c7e52f542da` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `46b651e0b62f0e282d4324ada2ac194734894dffb5120a83b3578e874689d0ce` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `bb59207c153e93836d00b934ad3c2af3b9c35ae496ca51b66e72fe028a5b7c38` |
