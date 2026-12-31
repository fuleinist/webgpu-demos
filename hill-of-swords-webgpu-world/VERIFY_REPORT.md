# Hill of Swords verification

Chromium used an **NVIDIA GeForce RTX 3090** through ANGLE D3D11 on 31 December 2026.
The preload read the device name from Chromium. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate viewports, input and quality on that GPU.
These measurements cannot predict frame times, memory use or battery life on physical laptops and phones.

## Changes in this round

- Moved the loose pale leather band attachment and knot wrap from the grip base to the top of the handle under the hex pommel. Removed the old grip-base wrap ring.
- Rebuilt both streaming band tails (material ID 19) as continuous smooth strips with dense stations and gentle curvature. Each tail has a rounded strap end, consistent vertex normals and an opposing thickness offset. The wind in `weaponVS` uses low-frequency harmonics. The saw-tooth defect is gone.
- Replaced the circular collar boss, bronze eyelet ring and side D-ring loop with a rectangular collar block. The block carries four parallel vertical grooves on each side.
- The block face now holds a proud dark patinated half-circle lock plate. The plate has a flat top, a recessed arc border and a curved bottom. A central vertical slot holds a hanging D-shaped ring lock. Two rivets flank the lock.
- Added a fifth 512×512 procedural forge-map layer (`forgeGen` layer 4) and a scratch and blood pass for IDs 15 and 16 in `weaponFS`. The blade uses rough dark gunmetal with dense multi-directional scratches. Long diagonal scratches, dense horizontal scratches and sparse vertical scratches carry cooler grey raised highlights. Dark maroon dried blood sits at the centre splotch, lower-left smear and dabs, right-edge streaks and bottom-edge smear.
- Kept all hours, seasons, poses, tour, audio, quality tiers and exposure multipliers. Summer uses `0.68` and Winter uses `0.585`. The rest of the hill did not change.

## Results

GPU timestamps cover the main pass through the final composite. RAF measures browser frame pacing.
The fixed tour lasts 60 seconds. The mobile runner samples only part of it.

| Season | Profile | Tier | Viewport | Seconds | Frames | Mean ms | p99 ms | Peak ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Summer | Desktop | High | 2560×1440 | 60.0 | 3600 | 3.938 | 5.625 | 6.986 | 60.0 |
| Summer | Laptop | Medium | 1920×1080 | 60.0 | 3604 | 1.933 | 2.909 | 5.473 | 60.0 |
| Summer | Mobile | Low | 844×390 | 39.1 | 2347 | 0.321 | 0.362 | 1.336 | 60.0 |
| Winter | Desktop | High | 2560×1440 | 60.0 | 3605 | 2.010 | 3.029 | 3.466 | 60.0 |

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

Mean frame luminance on a 0 to 255 scale, measured from the desktop-gpu PNGs.

| Frame | Previous round | This round | Change |
| --- | --- | --- | --- |
| Summer pose 1 | 76.8 | 76.8 | 0.0% |
| Winter pose 1 | 122.4 | 122.4 | 0.0% |

Region means of the Golden hour Summer pose 1 against the painting, in sRGB bytes.

| Region | Painting | Final pose 1 |
| --- | --- | --- |
| Upper sky | 170.5, 123.8, 149.9 | 154.3, 93.8, 118.6 |
| Cloud band | 166.6, 139.16, 158.9 | 146.8, 93.7, 123.4 |
| Middle slope | 124.3, 103.9, 126.3 | 104.1, 85.8, 87.0 |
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

This round used assistant vision checks on the new renders. The inputs were Summer and Winter pose 1, pose 4 and 2560×1440 hilt close-ups.
The checks found the band knot at the top of the handle under the hex pommel. The tails are pale, smooth and tapered, and they clear the blade in pose 1 and pose 4.
The collar reads as a rectangular grooved block with a half-circle lock plate. The plate holds a central slot, a hanging D-ring and two rivets. No circular boss or side loop remains.
The blade shows pitted dark gunmetal, dense scratches in several directions and dark maroon stains.
No separate isolated critic pass ran in this round.

## Production

Both builds generated byte-identical production HTML (`79,018` bytes). The byte comparison returned identical.
The offline production test (`source/test.mjs index.html`) and controls test (`source/controls.mjs`) recorded zero errors and zero network requests.
All three bundles passed the external reference audit.

| File | Bytes | Gzip bytes | SHA-256 |
| --- | --- | --- | --- |
| index.html | 79,018 | 32,468 | `3309524467a1697620549c1f6be9f58b49bbb8019ba70dd1ee7543658d0d5d36` |
| dev.html | 101,114 | 38,944 | `2e2865f3465230304da17084f0608e0a43ddcc83a2444731c3ea4c6e98243e4b` |
| readable.html | 100,014 | 38,527 | `73f19e2b52c6c4d69bd7be4c9807f0c235e0c26175b7538c3b66810a9c300a78` |

<details>
<summary>Gallery SHA-256 hashes</summary>

```text
b51ab22fb1f77551b99614b8d03715df16fb2965e0667057ecf6daf75c8ce3a0  flythrough-strip.jpg
849d5d5c57a2df067aadc9c9f6160737cd284881d99b9b5c7569a53903e4a8fd  hour-dawn.jpg
ad864cbd6c8feb874722267048c5a9bbaa279ba1b53d73729afa74c92c0d481c  hour-dusk.jpg
09ceb953af7b70b26cc3fa5bf1cbb59f109c6c3cd2262382d69b907fe64eeeb1  hour-night.jpg
4959d89393a14fa7f3576623716cf10fdefb59c7ff5e9099ef0e8982f26edec5  hour-noon.jpg
4b74f12bb55d00e04429b7eea3f66869f3b38ac2371dacb85d2c968cfbc45f07  pose_1.jpg
c68d111c10ea827a94494510ef038f2ea320fc67d71fa83b27701f5456e98301  pose_2.jpg
8a5077b1f010c4a0bf90d7860ba0e3e196c0ff969ff585e4933b376c743911f9  pose_3.jpg
97f18ab4b858acee589679592d75786f2c63fbc8bd924294277fbb37c10b087b  pose_4.jpg
2646f7c90c8564c348ff174669095ca2e6941e11579ed4bc5b7d7c589a3299e9  pose_5.jpg
850909ae3ff7e4e9d18db97c3d6bd1545dd699bf5afc7824ede96a4e8b02b84d  pose_6.jpg
0d80076f181be81e796018931b671e501b52776f7b93934e1882f94a7191949f  winter_1.jpg
90e6c258c5675f63052bf4000fbc3821f6bfed9ded3cb2eac224d319f2dba6ed  winter_2.jpg
fb07fe15da2e05c1c1afce920f78dfb62b762c0052f196efba5b6dcaa008d39b  winter_3.jpg
a7a709f8e51dd1d784cf2546ea659e236ed1ef300b6b9a8fe144635b484df79d  winter_4.jpg
5b562ff6c7b246f2e57d731df7abb2ed1c78cf648740ae4df69fc720eb4a788f  winter_5.jpg
f9399fde222a3505921294013a9928f9b368eb47af87fab78e3684da2af630d4  winter_6.jpg
0ca1e09d540bb5cb44c7cd34e1221951679bde4bee2df2e8a0fa3d9b3ae18f06  winter-flythrough-strip.jpg
9ac2635e0af58c63b08aff6584de1dfdd2ac3bfd4dfcf4eef7206c1abf9fc327  winter-hour-dusk.jpg
fd88a0f9c50757aad1f612e0e98a6d89a25c09f4000f8a69bfdf1f0dd7a3547f  winter-hour-night.jpg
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
