# Under the Tree verification for v8

## Results

The production page contains 102,291 bytes. Gzip at level 9 gives 43,307 bytes.
Two builds produced identical HTML for all three pages.
All ten final capture reports show zero page errors, WGSL errors and WebGPU validation errors.
The [production test](verify_out/test.log) recorded zero external requests. The app works offline from `file://`.

The scene retains 30 unique labels, five 60-second tours and the `?chapter=` override.
The changes add no arrays, closures or objects to `frame()` or `render()`.
The chapter selector controls the wall mesh, the canal and the shader cut.
The scene contains no human figures.

## Canal across the city

The water mesh follows azimuth `−5 × 2π / 192`. Its centre line passes through XZ (0, −700).
The mesh spans 1,600 m from −900 m to +700 m. The positive direction points toward the meadow.
Wall Maria encloses 1,040 m of that length. The town occupies 920 m.
The water widens from 16 m to 30 m at each wall crossing and to 28 m at each end.
Each crossing has two 13.5 m arches, a 3 m pier and a 7.8 m crown.
The open barrels replace the dark panels behind the arches.

| Sample | Distance along canal | Width | Water Y | Both bank crests Y | Drop |
|---|---|---|---|---|---|
| Town | +120 m | 16 m | −0.50 m | +0.10 m | 0.60 m |
| Outside Wall Maria | +600 m | 16 m | −0.50 m | +0.10 m | 0.60 m |
| Mountain foot | +700 m | 28 m | −0.50 m | +0.10 m | 0.60 m |

The [audit](verify_out/audit.log) reads water and bank vertices. It measures the shortest lateral distance from a roof vertex to the 16 m channel.
The minimum clearance is 9.328 m from the water, or 17.328 m from the centre line.
Each masonry bank carries a 3.5 m towpath. Eleven stone bridges span the canal.
The outer banks slope into the water. The shader lowers the foothills and clips the plain at the waterline.

## Shiganshina and the walls

| Structure | Radius | Nominal height | Road gates | Water openings |
|---|---|---|---|---|
| Wall Maria | 520 m | 50 m | Original 8.2 m doors | Two pairs of arches |
| Wall Rose | 322.4 m | 50 m | 3 gates, each 9 m by 15 m | Two low arches |
| Wall Sina | 161.2 m | 50 m | 3 gates, each 9 m by 15 m | Two low arches |
| Shiganshina | 65 m | 30 m | 1 gate, 8 m by 12 m | None |

The arc joins Wall Maria at both circle intersections. The district extends 6,812.73 m² beyond Wall Maria.
The area inside Maria is 849,486.65 m². The ratio is **0.802%** against a limit of 2%.
The 12 houses and two windmills reach a maximum radius of 60.25 m inside the district.
The road runs between the two gates. The mills and one house moved inward to clear the arc.
One original eave reaches 2.19 m beyond the centre line of Maria, within its nominal 2.5 m half width.
Each ring has three gate approaches at intervals of 120°. Each approach extends 23 m on either side.
The generator excludes 316 buildings under the rings, 24 on the approaches and 199 along the canal.
It retains 2,543 of the original 3,082 buildings. Each exclusion counts once.

| Chapter | Town buildings | Centroid XZ | Distance from (0, −700) | Town vertices | Town triangles |
|---|---|---|---|---|---|
| ch1 | 2543 | (−0.47, −699.03) | 1.08 m | 122483 | 65302 |
| ch139 | 3656 | (−1.57, −700.55) | 1.66 m | 174649 | 90756 |
| extra1 | 3757 | (0.62, −683.87) | 16.14 m | 217717 | 118408 |
| extra2 | 3198 | (0.58, −700.91) | 1.08 m | 104793 | 59364 |
| extra3 | 3136 | (1.42, −700.10) | 1.42 m | 163137 | 88536 |

### Camera checks

Wall Meadow retains the original tree and flower framing. The district wall screens the lower houses from that angle.
Outer Gate looks over the new wall toward the main gate, houses and windmills.
Wall Walk shows the district and its connection to Maria. Valley Aerial frames all three rings and both canal ends.
The camera rises to 900 m for this view. The field of view increases with altitude and the distant haze decreases.
The tour uses monotone interpolation in `ch1` to avoid overshoot. The other four tours retain their original positions.

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Wall Meadow | 17.5, 29.5, 27 | 2, 25, -180 |
| 2 | Flower Slope | 18, 26.5, 24 | -1, 26.5, -2 |
| 3 | Outer Gate | 37, 90, -81 | 34, 8, -161 |
| 4 | Wall Walk | 166, 134, -111 | 27, 11, -158 |
| 5 | Valley Aerial | -640, 900, -760 | -120, 0, -734 |
| 6 | Canal Arches | -110, 54, -62 | -84.7, 5, -187 |

## War at night

Night Siege and Air Raid have no inset, box or magnified aircraft and bomb in the upper right.
The renderer omits the panel quad, dummy instance, camera check and both inset draws.
The shader omits the orthographic projection and marker branch. The flight pipeline still uses the shared scene uniforms.
The mesh has 48 aircraft instances across six lanes. Each instance has 156 aircraft triangles and three bombs of 180 triangles each.
The aircraft retain the N3, NANY and 505 markings. The bombs retain their original release times and trajectories.
The bombs occupy few pixels at this scale and can blend into embers.

A separate offline test held the clock fixed in the production page.
It compared normal frames with frames that omitted bomb geometry, then with frames that also omitted the aircraft.
It counted pixels in the upper 55% with a change above three units in any RGB channel.
The test changed only the draws in the test browser. The [flight log](verify_out/flight.log) records the results.

| View | Time | Bomb pixels | Aircraft pixels |
|---|---|---|---|
| Night Siege | 3.5 s | 123 | 7,086 |
| Air Raid | 7.6 s | 30 | 7,341 |

## Terrain and GPU profiles

The [terrain check](verify_out/terrain.log) shows that all five chapters draw the same terrain, valley and mountain meshes. Each signature matches the approved terrain signature.

```text
terrain ch1     0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d draws=terrain,valley,farHills PASS
terrain ch139   0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d draws=terrain,valley,farHills PASS
terrain extra1  0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d draws=terrain,valley,farHills PASS
terrain extra2  0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d draws=terrain,valley,farHills PASS
terrain extra3  0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d draws=terrain,valley,farHills PASS
terrain meshes built=3 terrain=77a5a6bc99ff valley=88b9590c755e farHills=291cf855ba17
```

Chromium used ANGLE D3D11 on an NVIDIA GeForce RTX 3090. Laptop and mobile simulate their target resolutions on the same GPU.
The benchmark follows the default chapter. Mobile samples a shorter interval. All means and peaks meet their limits.

| Profile | Viewport | Seconds | Samples | Mean ms | Limit ms | p99 ms | Peak ms | Peak limit ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-gpu | 2560x1440 | 60.0 | 3607 | 4.431 | 11 | 8.927 | 10.061 | 16.7 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3602 | 3.386 | 16.7 | 8.461 | 11.367 | 22 | 60.0 |
| mobile | 844x390 | 39.5 | 2372 | 2.263 | 33.3 | 5.663 | 9.599 | 50 | 60.0 |

## Colour and snapshot checks

Each RGB triple gives the mean for one horizontal quarter of the PNG.
The last columns give the largest absolute channel difference against the approved WorldSpec table. The limit is 10 units.

| Chapter | Top | Upper middle | Lower middle | Bottom | PNG max | JPEG max |
| --- | --- | --- | --- | --- | --- | --- |
| ch1 | 75.52/122.47/148.12 | 41.59/68.15/85.44 | 36.28/58.77/62.87 | 30.07/52.59/35.46 | 6.12 | 6.07 |
| ch139 | 104.05/106.45/79.85 | 86.23/86.91/64.17 | 77.07/79.89/45.29 | 62.06/76.68/22.33 | 0.30 | 0.00 |
| extra1 | 166.67/179.88/161.69 | 172.12/175.49/169.26 | 155.70/158.09/143.76 | 156.50/159.96/127.96 | 8.57 | 8.46 |
| extra2 | 38.45/32.95/42.48 | 48.41/30.90/31.80 | 72.02/41.68/32.09 | 34.03/31.03/41.44 | 5.43 | 5.52 |
| extra3 | 222.84/225.40/223.67 | 216.24/218.98/216.61 | 203.51/207.69/202.64 | 90.37/104.05/81.28 | 4.60 | 4.23 |

The original runtime used 0.40 for gameplay bloom in every chapter.
A control capture of the unmodified snapshot also exceeded the approved sky target.
The shader now uses the five existing bloom gains from WorldSpec. The palette targets and protected JPEGs remain unchanged.

The table compares the whole PNG with the corresponding JPEG in `.tmp/snapshot_v8/screenshots/`.
Each value is the absolute difference between channel means. The limit is 2 units per channel.

| Chapter | Mean RGB difference | Maximum |
| --- | --- | --- |
| ch139 | 0.068/0.038/0.003 | 0.068 |
| extra1 | 0.208/0.268/0.202 | 0.268 |
| extra3 | 0.795/0.652/0.793 | 0.795 |

## Evidence

| Chapter | Hero PNG | Cover JPEG |
| --- | --- | --- |
| ch1 | [`verify_out/chapters/ch1/pose_1.png`](verify_out/chapters/ch1/pose_1.png) | [`screenshots/chapter-ch1.jpg`](screenshots/chapter-ch1.jpg) |
| ch139 | [`verify_out/chapters/ch139/pose_1.png`](verify_out/chapters/ch139/pose_1.png) | [`screenshots/chapter-ch139.jpg`](screenshots/chapter-ch139.jpg) |
| extra1 | [`verify_out/chapters/extra1/pose_1.png`](verify_out/chapters/extra1/pose_1.png) | [`screenshots/chapter-extra1.jpg`](screenshots/chapter-extra1.jpg) |
| extra2 | [`verify_out/chapters/extra2/pose_1.png`](verify_out/chapters/extra2/pose_1.png) | [`screenshots/chapter-extra2.jpg`](screenshots/chapter-extra2.jpg) |
| extra3 | [`verify_out/chapters/extra3/pose_1.png`](verify_out/chapters/extra3/pose_1.png) | [`screenshots/chapter-extra3.jpg`](screenshots/chapter-extra3.jpg) |

| Chapter | View | Evidence | Gallery |
| --- | --- | --- | --- |
| ch1 | Wall Meadow | [`verify_out/views/ch1/pose_1.png`](verify_out/views/ch1/pose_1.png) | [`screenshots/pose_1.jpg`](screenshots/pose_1.jpg) |
| ch1 | Flower Slope | [`verify_out/views/ch1/pose_2.png`](verify_out/views/ch1/pose_2.png) | [`screenshots/pose_2.jpg`](screenshots/pose_2.jpg) |
| ch1 | Outer Gate | [`verify_out/views/ch1/pose_3.png`](verify_out/views/ch1/pose_3.png) | [`screenshots/pose_3.jpg`](screenshots/pose_3.jpg) |
| ch1 | Wall Walk | [`verify_out/views/ch1/pose_4.png`](verify_out/views/ch1/pose_4.png) | [`screenshots/pose_4.jpg`](screenshots/pose_4.jpg) |
| ch1 | Valley Aerial | [`verify_out/views/ch1/pose_5.png`](verify_out/views/ch1/pose_5.png) | [`screenshots/pose_5.jpg`](screenshots/pose_5.jpg) |
| ch1 | Canal Arches | [`verify_out/views/ch1/pose_6.png`](verify_out/views/ch1/pose_6.png) | [`screenshots/pose_6.jpg`](screenshots/pose_6.jpg) |
| extra2 | Night Siege | [`verify_out/views/extra2/pose_1.png`](verify_out/views/extra2/pose_1.png) | — |
| extra2 | Launchers | [`verify_out/views/extra2/pose_2.png`](verify_out/views/extra2/pose_2.png) | — |
| extra2 | Air Raid | [`verify_out/views/extra2/pose_3.png`](verify_out/views/extra2/pose_3.png) | — |
| extra2 | Burning City | [`verify_out/views/extra2/pose_4.png`](verify_out/views/extra2/pose_4.png) | — |
| extra2 | Fire Aerial | [`verify_out/views/extra2/pose_5.png`](verify_out/views/extra2/pose_5.png) | — |
| extra2 | Smoke Towers | [`verify_out/views/extra2/pose_6.png`](verify_out/views/extra2/pose_6.png) | — |

The [tour strip](screenshots/flythrough-strip.jpg) contains six 800 × 450 frames from the desktop tour.
The source frames are `verify_out/desktop-gpu/fly_1.png` through `fly_6.png`.
Each desktop PNG measures 2,560 × 1,440 pixels. Each gallery frame measures 1,600 × 900 pixels.

## Commands and exit codes

Bash used `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world`.

Each run used these settings.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp verify_out/desktop-gpu verify_out/laptop verify_out/mobile verify_out/chapters verify_out/views
```

| Command | Exit | Log or result |
|---|---:|---|
| `cd source && npm run build:dev && npm run build && cd ..` twice | 0 each | index 102,291 B, dev 132,244 B, readable 131,159 B |
| `sha256sum index.html dev.html readable.html` and `sha256sum -c` | 0 each | Three matches |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/desktop-gpu --profile desktop-gpu` | 0 | [Log](verify_out/desktop-gpu/desktop-gpu.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop` | 0 | [Log](verify_out/laptop/laptop.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile` | 0 | [Log](verify_out/mobile/mobile.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/ch1 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=ch1"` | 0 | [Log](verify_out/chapters/ch1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/ch139 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=ch139"` | 0 | [Log](verify_out/chapters/ch139.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra1 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra1"` | 0 | [Log](verify_out/chapters/extra1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra2 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra2"` | 0 | [Log](verify_out/chapters/extra2.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra3 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra3"` | 0 | [Log](verify_out/chapters/extra3.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/ch1 --profile desktop-gpu --poses 6 --skip-bench --query "chapter=ch1"` | 0 | [Log](verify_out/views/ch1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/extra2 --profile desktop-gpu --poses 6 --skip-bench --query "chapter=extra2"` | 0 | [Log](verify_out/views/extra2.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html` | 0 | Offline production checks |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs` | 0 | Controls and chapter selection |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/hours.mjs` | 0 | Five chapter checks |
| `node source/terrain.mjs` | 0 | Five identical signatures |
| `node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile` | 0 | Geometry, size, chapters, labels, colour and timings |
| PowerShell with System.Drawing | 0 | Nine JPEG exports at quality 94 |
| `node --input-type=module` | 0 | Mesh dimensions, camera checks and flight comparison |
| `python -` with Pillow and hashlib | 0 | Palette, snapshot and SHA checks |
| `git diff --check` | 0 | No whitespace errors |

An early capture exited 1 because a WGSL condition mixed logical operators without parentheses.
The final shader passed all final captures.
The first aerial review showed two corners beyond the valley. The final framing excludes both corners.
Early STE checks of this report returned 1 for inconsistent wording. The final check passed.

Both STE scripts returned 0 for each document. The checks found zero hard violations.

```bash
for f in README.md WorldSpec.md VERIFY_REPORT.md
do
  python "C:/Users/Nasal/AppData/Local/hermes/skills/writing/asd-ste100/scripts/ste-lint.py" "$f"
  python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" "$f"
done
```

## Assumptions and limits

- The existing radii take precedence over the approximate 470 m town radius. The actual town radius is 460 m.
- Two 700 m reaches give only 1,400 m. The far reach extends another 200 m into the mountain belt.
- The 11 cross streets serve the avenue grid. The approaches shift near the wall foundations.
- The bank readings use the constructed crests on the mesh. The surrounding terrain varies with the slope.
- The wall heights use the local street plateau. The foundations extend farther down beside the canal.
- The gate widths use the inner wall face. The opening heights use the nominal street level at the centre.
- The district fraction uses the area outside Maria divided by the area inside Maria. It includes the curved ends.
- The gallery uses `ch1` for the six poses and the tour strip. The protected chapter comparison uses mean RGB as in v7.
- The frame times apply to this host. The builders sample tour clearance at 0.1 s intervals.

## Absolute paths for changed deliverables

- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/VERIFY_REPORT.md`

## SHA-256

The 51 rows cover the HTML, guides, verifier, source, gallery and 17 evidence frames.
The list excludes this report and the runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `b634406f0d75c0dd316f098d544519761cbf76118bf41d71ff37bbc155bd2830` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `df9a957afba2fe1a34e8bb2486813ece9c297d1bab2e2e4320201ffaf118bc48` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `9a68f0607db1abd8c64ebc97c0f09855c8d15451e3930cccbb8eab166e3fded0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `060822612cfa8adf22bda59853a38f8ee6196c954a70c407ede32c0661fee4d2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `729c752975ec362fd49482d6291109beec62d7738096faa12228bcf5dbc6fa4b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `a9d239692b6287d48758505468ffcc6d9d3cae5ca6a8f93c9484665307f7178a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `27601b73817baa3a34436ed8343efbee012201644d4dc6e5138779d5c8dffb60` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `9c6a77ad74000b4509b3c48adf9a36e3afa24d54cb690338341cb60aba576dd6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `0846386a60bff80b9511b4203c7b75b910ec37f5e222f2b0eb6a7ac20798252c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `27126fd209f6bd79345b425896a31b6fcdaeabdfb1eeb6b0fcfde1ef67e9733e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `835a93bfac9e298ca9cb9fb6a404487ee2d0fe1c08b0e4707adf733f9c027928` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d2a67176d2e8c92f8ffbd24d0e531052d5117cfbe25609f65f2fe83d602b6a07` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `2319e977214dd589273e188be412f5076b55ee625e42a6a6bc4d9909a00189dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `cb711bb355c4ca87626d9a8e998dce4351a350b290064dd7bb286d5c03910478` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `65e4387e2544418f2924f7b9c2e057044f58d69d072759ebd7a56a602d497b98` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `a798fbfb28ce663415ab37d77cbb4ef22542e52bd7e571df87c070754bad36df` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `9b47be67a4c4b4fc222c59728801b6122194d88d0532363bed7115ef060885cc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `1d0c3bb199cf46c4bd59be7d40fa6572b111583829a1aaf11e1d01a79d89b0cb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `90d139c4704985fec933b18d1415c57d71413ee6108e9aa39f11a7b4352ae1a6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `939a0fd03db643486c4a2dc68175110c3f208ff0c554d6520d6b8f10c90c52cb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `5b27a58448d2926b59fd63896c9c8ad70675afd3eac3aabe5d41247fcfdd77ea` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `8a14ca8d4494ea122af047e7984c863e19a46be8f15b8afc684004f36fd063aa` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `c3078aa90fbebc10d64c0f8e74afd36976fb77c7ceac4b554ca3cc0a41345281` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `6fa746f3ddc6e00ed916adc3649bb65aa26c16e8da27db83001afaedb681215f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `59177dcce2b13179c9c56d7e7423359438db050b296946c0279731214766e97b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `26453e3771b94626af5a42b837b153fd8fbfdbc29f6ce88968c1d9ee24e8c47b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `b6bb35b5c50c2a5cd59a1c7ae9066410e8e5999d475811d6af7453863a44bade` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `2d3da8c5573cbd6e91f54a09da6df545f0b7ff4919fcd10249ec10c60c5fbf8f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `9514aa97162dcccd3fa00923c345b7559e35fa225ac922bfa2578e60988f4cfd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `6db10865e09a120ba9eb7eb08b53f11a1b59ed6bbf22b1bd102a0b3298d1c52b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `5660e992ebc24a5bfb8a2447c81f4d79faccfc27afcda2159c1abc0fa5d5068c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `df4b5311e2b7ec70f790ef8e23ff84daa8c53a60aa3ca4dfdecccadc8704124a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `d9d58252bac6c66a8d7e37b2c7fb76b04e85d7d37f5fa6d896986dc0a2c6b8ba` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `b12d7f5dec6e47074b7301414a6d2ed46e5325080b93f44861b376f778ea2d1e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `ae3300f6342786a0378d19215915dd84f3aab039076c07a6f2355f3464765956` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `886dcefd243209e5c825fd678417382f0be5e5e4d3f6db293c2df16bc95146e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `8aae017b253eade83e4a3b7a23799f26d1b5617ec87961e9e8fae335425b4b1d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `25e076813ec49b8b867b434ae2fcd992c2c83b06d087532d9717d60c4aa75d92` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `8ec5f8d7fe3314410a4234f697347ffe7ebc62cc7b906e4062d377c22c201486` |
