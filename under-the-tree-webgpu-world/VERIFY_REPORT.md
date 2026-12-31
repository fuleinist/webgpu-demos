# Under the Tree verification — round 08

## Changes from round 07

Terrain stays locked to scene 1. All five chapters draw the shared `terrain`, `valley` and `farHills` meshes built once.
The terrain parity SHA-256 signature is `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` for all five chapters.

Round 08 improved close-range material quality across secondary views while holding every palette band within `4.26` units of Round 07:

- Hero tree bark and foliage (`shaders.js`): Replaced planar bark UVs on the hero trunk (`id=8`) with centered cylindrical wrapping (`cxOff`/`czOff`, periodic `uCyl`). Added vertical fissures, fine grain and collar moss (omitted in `extra2`). Added distance-faded leaf and needle micro-detail (`id=10`, `id=23`) with subtle canopy tip warmth.
- Outer gate and wall (`world.js`, `shaders.js`): Added a recessed header lintel and eleven hanging iron portcullis bars in `wall()`. Added running-bond courses, slab variance, rain drip streaks, base damp staining and deck joints.
- Valley roofs and facades (`shaders.js`): Added terracotta tile courses and patch variation for `ch1` and `ch139`. Added standing-seam slate ribs for `extra1`, stone course lines and window sills in `ch139`.
- Ruins and rebar (`shaders.js`): Limited heavy moss in `extra3` (`id=24`) to upward faces and sparse crevices so vertical faces expose spalled concrete and cracks. Added rust oxidation on `extra3` rebar (`id=17`) and damp base staining.
- Contact shadows (`shaders.js`): Added base darkening for boulders (`id=7`), hedges (`id=23`), kerbs (`id=12`), posts (`id=17`) and vehicles (`id=20`, `id=21`, `id=22`). Tightened plaza AO beneath the `extra1` hedge ring and kerb.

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
| desktop-gpu | 0 | 2560×1440 | 60.0 | 3610 | 4.814 | 11 | 7.669 | 9.905 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920×1080 | 60.0 | 3603 | 3.654 | 16.7 | 8.332 | 11.359 | 22 | 60.0 | 0 |
| mobile | 2 | 844×390 | 39.1 | 2347 | 4.233 | 33.3 | 7.106 | 10.060 | 50 | 60.0 | 0 |

All averages, p99 values, peaks and frame rates passed with zero page errors, zero WGSL errors and zero WebGPU validation warnings.

## Chapter captures

Each chapter capture used view 1 at 2560 × 1440. The gallery stores 1600 × 900 JPEGs and a 1600 × 1350 tour strip.

| Chapter | Hero view | PNG Mean RGB | PNG luma | JPEG Mean RGB | JPEG luma | Exit |
|---|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 49.02/80.87/89.42 | 74.72 | 49.02/80.84/89.49 | 74.70 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 82.30/87.44/52.87 | 83.85 | 82.28/87.44/52.91 | 83.85 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 161.74/168.08/149.59 | 165.40 | 161.78/168.09/149.71 | 165.42 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 50.90/35.74/37.47 | 39.09 | 50.77/35.77/37.34 | 39.07 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 181.46/187.07/179.77 | 185.35 | 181.52/187.30/179.87 | 185.54 | 0 |

Every chapter pair exceeds the RGB distance threshold of 15 and the luma separation threshold of 7.

### Four-band palette means

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 53.62/94.41/115.69 | 79.07/122.99/156.64 | 41.25/66.06/67.62 | 22.13/39.90/18.03 |
| ch139 | 104.02/106.42/79.86 | 86.25/86.93/64.19 | 77.09/79.87/45.28 | 61.75/76.56/22.29 |
| extra1 | 166.37/179.44/161.33 | 171.02/174.67/167.96 | 150.35/154.20/135.19 | 159.37/164.06/134.38 |
| extra2 | 38.79/33.10/42.31 | 48.71/30.26/30.72 | 74.44/41.72/29.22 | 41.13/38.02/47.11 |
| extra3 | 221.65/224.57/222.58 | 214.87/217.86/215.36 | 198.41/202.76/198.53 | 91.15/104.03/83.00 |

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
| `npm run build:dev` / `npm run build` | 0 | `index.html` 78,277 bytes (33,580 gzip), `dev.html` 98,131 bytes (38,918 gzip), `readable.html` 97,046 bytes (38,499 gzip) |
| `verify_world.mjs --profile desktop-gpu` | 0 | avg 4.814 ms, p99 7.669 ms, max 9.905 ms, 0 errors |
| `verify_world.mjs --profile laptop` | 0 | avg 3.654 ms, p99 8.332 ms, max 11.359 ms, 0 errors |
| `verify_world.mjs --profile mobile` | 0 | avg 4.233 ms, p99 7.106 ms, max 10.060 ms, 0 errors |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `6a636800cbc706c79af35008f5ff2b5d95d0eeeb8f952a8a6c2a15b2ae99a4a8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `e5943fc255924eff9aa54aef852a9f0755dcf200e3408155cf6a0ad9e638bf22` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `067d1f8d7d1264b28cbed66f49782bbf7678195aec2416b720c45d67525f225e` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `c1dbf3f2dd7eb6c8dd92dd58acf6ffe5fb7d65673382da3d0abf8578bb3cd4d8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `a02d7b65880705476c7bdcbfb26cab68e903e5ecf2a2905d7ff6a790e0b7e1b6` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `5f70e75345ce821f7fc66e42032afbe4dce1720563780377426b4e46c9681e4f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `c4c1a4734ae86a28a13ceb22f2e1a534331dd8db229b71ec0292428eb2088278` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `6dfa8281f48f3744da12856e46e83fa74078b27372cfc77687e82084cb4204fb` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `b71365b1b9b3f7d955f08cdb82e05a151c44ff480730eb3f1ad8c9a534ee718d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `946c86786267104aa0d521f12965ceec673da6fbc351478161dd25f4f0ee8db7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `3a66d5d309bb1f4815da2c35cebebb0b7ebeda428a0f7b28f070d689ae42aa37` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `1034839f8c27c85fa375903afaddd40c8e9be354392671a57d1b66ceb5bd0af5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `e171934d0b30f710fc45cdf4d6be888be79c0d686fd1e06e716185bc219022e1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `069e582984d7df78a02a948324897a9cfe574f2f862b10eae896e6664b003be8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `ce2160a69e4990a02307703ed1af49e8e06ca9609880903c4dc9ea79ab518fbd` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `a291782456d9400612e02be5ff15066c009dab1e7d7d4637d8f9fa61692df5a1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `d08b277ba6c56407dc4707d6726c31f6b3ef201df1047397c37ea3612875dac2` |
