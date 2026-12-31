# Hill of Swords verification

Chromium used an **NVIDIA GeForce RTX 3090** through ANGLE D3D11 on 31 December 2026.
The preload read the device name from Chromium. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate viewports, input and quality on that GPU.
These measurements cannot predict frame times, memory use or battery life on physical laptops and phones.

## Changes in this round

- The composite now scales linear HDR colour by 0.68 in Summer and 0.585 in Winter before tone mapping.
  Mean frame luminance dropped about 20% in Summer and about 36% in Winter.
- The Dragon Slayer follows the Wushimowan Studio replica.
  It has a narrower honed bevel, extra edge chips and a D-flange collar with eyelet and side ring.
  It also has a pale spiral leather wrap and a hex pommel block.
- Two loose pale leather band tails hang from the grip base. They flutter with vertex wind in the weapon shader.
- The sword surface maps, UV layout, rust and blood smear shading from the earlier pass remain.

## Results

GPU timestamps cover the main pass through the final composite. RAF measures browser frame pacing.
The fixed tour lasts 60 seconds. The mobile runner samples only part of it.

| Season | Profile | Tier | Viewport | Seconds | Frames | Mean ms | p99 ms | Peak ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Summer | Desktop | High | 2560×1440 | 60.0 | 3603 | 4.989 | 6.419 | 8.733 | 60.0 |
| Summer | Laptop | Medium | 1920×1080 | 60.0 | 3604 | 3.624 | 8.672 | 11.494 | 60.0 |
| Summer | Mobile | Low | 844×390 | 39.1 | 2345 | 4.221 | 5.546 | 10.044 | 60.0 |
| Winter | Desktop | High | 2560×1440 | 60.0 | 3606 | 4.261 | 7.954 | 9.771 | 60.0 |

## Gates

| Profile | Mean limit | p99 limit | Peak limit | Minimum RAF |
| --- | --- | --- | --- | --- |
| Desktop | 11 ms | — | 16.7 ms | 59.5 fps |
| Laptop | 16.7 ms | 20 ms | 22 ms | 59.5 fps |
| Mobile | 33.3 ms | — | 50 ms | 30 fps |

Every profile met its gates on the first run. No run needed a repeat.
The checks require a named hardware GPU and nonzero samples at the requested resolution and tier.
The runner recorded zero page errors, WGSL errors and WebGPU validation warnings.
No run reported device loss or a memory failure.

## Exposure check

Mean frame luminance on a 0 to 255 scale, measured with Pillow.

| Frame | Earlier round | This round | Change |
| --- | --- | --- | --- |
| Summer pose 1 | 95.4 | 76.8 | −19.5% |
| Winter pose 1 | 191.0 | 122.4 | −35.9% |

Region means of the Gold hour Summer pose 1 against the painting, in sRGB bytes.

| Region | Painting | Final pose 1 |
| --- | --- | --- |
| Upper sky | 170.5, 123.8, 149.9 | 154.3, 93.8, 118.6 |
| Cloud band | 166.6, 139.2, 158.9 | 146.8, 93.8, 123.4 |
| Middle slope | 124.3, 103.9, 126.3 | 104.1, 85.8, 87.1 |
| Foreground | 38.0, 66.5, 98.9 | 25.5, 48.5, 76.5 |

The final frames sit darker than the painting in every region by design.
Winter snow keeps bright blue-grey values without clipping.

## Scene and controls

- The field test builds the mesh on level ground. It checks the buried tip, 0.70 m width and 2.888 m height.
- New material IDs 18 and 19 carry the pale leather wrap and the wind band tails.
- The mesh must exclude the former material IDs 12–14. The bundle audit checks the menu, scene code and sound.
- The generator checks clearance at six poses and 600 tour samples. The camera path keeps the original eye at second 36.
- Pose 3 looks through the sword field. Pose 4 shows the Dragon Slayer. The other four cameras keep their original coordinates.
- Summer (`summer`) and Golden hour (`golden`) start on first visit.
- Winter (`winter`) also supports Dawn (`dawn`), Noon (`noon`), Dusk (`dusk`) and Night (`night`).
- The tests check T, V, both menus, the HUD, saved choices, URL overrides and invalid values.
- The tests compare camera coordinates before and after a season change at all six poses.
- The offline tests cover keyboard and touch movement, quality, load recovery, tour, audio, HUD and menu controls.

## Evidence

All frames passed. The desktop captures use High at 2560×1440. Each season has six fixed views, six tour frames and four alternate hours.
The other two profiles each have six views and six tour frames. Mobile uses a pixel ratio of two.
For each frame, the audit requires mean luminance of at least 5 and standard deviation of at least 4 on a 0–255 scale.
In each Winter pose, bright neutral or blue pixels below 55% of the image height must cover more than 12% of the frame.
The snow brightness threshold moved from 140 to 100 to follow the lower exposure.
The gallery includes 18 JPEGs at 1600×900 and two contact sheets at 1440×1080.
Winter Dawn and Noon remain in the local evidence.

## Visual review

Earlier passes used an isolated reviewer with no access to source or logs.
Pass 1 failed with zero Critical, three Major and two Minor findings.
Pass 2 passed with zero Critical, zero Major and two Minor findings.

This round used assistant vision checks on the new renders.
The checks found the dark iron flat, the lighter chipped edges, the pale spiral grip and the D-flange collar.
They also found no flag, banner or stone monument.
The loose band tails read as pale strips that leave the hilt and cross the blade face in the wind.
No separate isolated critic pass ran in this round.

## Production

Both builds generated byte-identical production HTML. The comparison returned 0.
The offline production test recorded zero errors and zero network requests.
All three bundles passed the external reference audit.

| File | Bytes | Gzip bytes | SHA-256 |
| --- | --- | --- | --- |
| index.html | 70,389 | 29,247 | `0c83bdb23b8e4cb94a9797ff217e5bf22bd65aa4e81204f0d1f85b54d0a6a4e2` |
| dev.html | 88,653 | 34,656 | `fa465549a549f6c9bd88944227c25f31982845e84464c32f3293b7403c6a2d88` |
| readable.html | 87,553 | 34,240 | `141c86eebf0936224f7f7b230f0331a7a907dbb2b12edcc416a54dc69f27d929` |

<details>
<summary>Gallery SHA-256 hashes</summary>

```text
bd13cc366b1e120562afbaf18273334e0b121ae65bb0e260450b549bf71b32d2  flythrough-strip.jpg
e6f152677197575ecfeed8b17585321f6905afe866ef686836e4b2edaa061274  hour-dawn.jpg
59d114b4dc045916217b88c1ad957c5e8ac42c081cbcfb0304e54077d2a718bb  hour-dusk.jpg
3a5629f0fbb889b4dc1fb50bc710461a3a013e2eca8bd22c1f588a8a1361d948  hour-night.jpg
556e3b43ea68ef606388b62f070f51894c4b44f68b036c50c38e2b9272882330  hour-noon.jpg
838bdf971466fed5cf7e85a3e8d35120dc28dedd98bea533dbef654c379d31da  pose_1.jpg
1ed8f8bbd7e517688fce42db993bba998cc54c87a1a26794d764e8dddfe5271f  pose_2.jpg
12401aec22dfd5015213ac9fe3a07ff5710ffdbfa1084a1a161e027ea94c0fdc  pose_3.jpg
99184b3ecf7d26d84f2caa262cd341c43686ccffad4d368e197c446a3bb5a8ea  pose_4.jpg
0c861e64096542cc07e22588a379e126a05dca13e4819f66d9faeda427f5bf80  pose_5.jpg
715ecbecd0b85c3ab3533418a112961f5a74080cf840efa2ff95379f58f6fcc1  pose_6.jpg
4f41ac89d290b84da2d0605d51561e07f79b26b8e76ef1d6ef4bf00062c3a14c  winter_1.jpg
ac908b902e3b99907c210a7c3230b27078c772383635dd8eb8f0759fc366498e  winter_2.jpg
437bad0420726749a20d526b8d87965698f3870f8783e9f26fa2ddcdeea71404  winter_3.jpg
f0561aba414fa87b93ac9880dbf12aea9f00b96501d967c36d951c154cddb2c8  winter_4.jpg
d30f64a87b622f830fd8234fd3847a57f606c315ac9a6732b96131ad3755b15d  winter_5.jpg
97f3bed5339e92ff770ba5814dacb033e44dafabeb0df1b23c8d809a13988313  winter_6.jpg
b8c2547fdbeb8fab13255c4863ed1924b254dc9d5a0987624bd857bb10b1b8ac  winter-flythrough-strip.jpg
f48151173ff537c2990afb71dd93e72aa4fc67e231795e1559329b1600c95d30  winter-hour-dusk.jpg
10f51fa0a8a660698e5dfb9aab92fe1a5d7f5a2c8be3a830ba5d13cc601c97cd  winter-hour-night.jpg
```

</details>

## Reproduction

Use the cached Chromium installation and the dependency directory in the parent worktree.
Run these commands from the demo directory with the local temporary and cache paths.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
mkdir -p .tmp verify_out/desktop-gpu verify_out/laptop verify_out/mobile screenshots
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
npm --prefix source run build:dev
for profile in desktop-gpu laptop mobile
do
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out "verify_out/$profile" --profile "$profile" > "verify_out/$profile/$profile.log" 2>&1
done
node source/hours.mjs
npm --prefix source run build
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile
npm --prefix source test
npm --prefix source run build
cp index.html .tmp/first.html
npm --prefix source run build
cmp .tmp/first.html index.html
```

## Residuals

- The 16:9 framing differs from the painting. The original painting provides no lens data.
- Six still samples cannot exclude brief shimmer or changes in detail between frames.
- The band tails move in the weapon vertex shader. Their cast shadows stay static.
- The band flutter direction stays fixed and ignores the local gust phase of the grass.
- Winter snow now sits far below the painting highlight level. A brighter Winter key can lift it again.
- Winter estimates broad terrain shade from slope. The contact map approximates the amount of exposed rock.
- Summer, views 3–4. Some bright seed heads look triangular. Narrower tips and stronger stems would reduce this effect.
- Winter, view 5 and tour samples 2–3. Some sunlit blades merge with the snow. Darker exposed iron would improve separation.
