# Under the Tree verification for v9

## Results

**One residual remains.** The desktop repeat peaked at 17.242 ms, 0.542 ms above the 16.7 ms limit.
The [full audit](verify_out/audit.log) returned 1 on both runs. All three averages passed.
The audit without profile arguments returned 0. The [desktop log](verify_out/desktop-gpu/desktop-gpu.log) contains both measurements.

The production page contains 102,238 bytes. Node reports 43,319 bytes with gzip at level 9.
Two builds produced identical bytes for all three HTML files.
All nine final capture reports show zero page, WGSL and WebGPU validation errors.
The [production test](verify_out/test.log) recorded zero external requests from `file://`.

The scene retains 30 unique labels, five 60-second tours and the `?chapter=` override.
The patch leaves `render()` and `frame()` unchanged. It adds no allocations to either function.
Extra 2 retains the aircraft and bombs without an inset. The scene contains no human figures.

## Trost and the three walls

The red circle on `ref15` places Eren's tree outside Trost.
The tree stands at XZ (0, 0), 700 m from the town centre at (0, −700).
It stands **180 m outside Rose** and **180 m inside Maria**.
Only `ch1` draws the rings, gate district and canal.

| Structure | Radius | Nominal height | Road openings | Water openings |
|---|---:|---:|---|---|
| Wall Sina | 161.2 m | 50 m | Three gates | Two arches |
| Wall Rose | 520 m | 50 m | Main gate with oak doors | Two pairs of arches |
| Wall Maria | 880 m | 50 m | Three gates | One arch |
| Gate district | 65 m | 30 m | One 8 m by 12 m gate | None |

Trost includes the 470 m town and its gate district.
Wall Rose retains the guardhouse, oak doors and iron portcullis.
The arc joins Rose at both circle intersections.
The gate district occupies 6,812.73 m² outside Rose. This equals **0.802%** of the 849,486.65 m² inside Rose.
The 12 houses and two windmills reach a maximum radius of 60.25 m from the gate centre.

### Wall Maria openings

Angles start at +Z and increase toward +X. The coordinates give the centre of each opening.

| Opening | Angle | XZ in metres | Width | Height |
|---|---:|---|---:|---:|
| Gate 1 | 3.75° | (57.55, 178.12) | 9 m | 15 m |
| Gate 2 | 123.75° | (731.69, -1188.90) | 9 m | 15 m |
| Gate 3 | -116.25° | (-789.25, -1089.21) | 9 m | 15 m |
| Canal | -9.375° | (-143.35, 168.25) | 24 m | 9 m |

### Town measurements

The generator reserves 98 lots at Sina, 9 at gate approaches and 203 along the canal.
It retains 2,878 of 3,188 eligible buildings. Each exclusion counts once.

| Chapter | Town buildings | Centroid XZ | Distance from (0, −700) | Town vertices | Town triangles |
|---|---|---|---|---|---|
| ch1 | 2878 | (0.70, −700.75) | 1.03 m | 135501 | 71896 |
| ch139 | 3656 | (−1.57, −700.55) | 1.66 m | 174649 | 90756 |
| extra1 | 3757 | (0.62, −683.87) | 16.14 m | 217717 | 118408 |
| extra2 | 3198 | (0.58, −700.91) | 1.08 m | 104793 | 59364 |
| extra3 | 3136 | (1.42, −700.10) | 1.42 m | 163137 | 88536 |

The full scatter starts with 102000 grass samples, 26000 flower samples and 1020 stones.
Reject flowers beyond 45 m. Keep about one flower in eight for the late sun.

## Canal

The canal runs **3,000 m** along azimuth −9.375°. Positive distances point toward the meadow.
It crosses 940 m of town and 1,040 m inside Rose.
The 11 stone bridges connect two 3.5 m towpaths. The closest roof edge clears the water by 9.319 m.
Each end widens into a semicircular basin. The tips have zero width.
Each Rose crossing has two 13.5 m arches, a 3 m pier and a 7.8 m crown.
The keystones extend down to Y = 7.605 m. The open vaults show the water through the wall.

| Location | Distance | Width | Water Y | Bank crest Y |
|---|---:|---:|---:|---:|
| Basin tip | −800 m | 0 m | −0.50 m | +0.10 m |
| Basin inside Maria | −786 m | 28 m | −0.50 m | +0.10 m |
| Rose | −520 m | 30 m | −0.50 m | +0.10 m |
| Town | +120 m | 16 m | −0.50 m | +0.10 m |
| Rose | +520 m | 30 m | −0.50 m | +0.10 m |
| Fields | +600 m | 16 m | −0.50 m | +0.10 m |
| Maria | +880 m | 16 m | −0.50 m | +0.10 m |
| Outer basin | +2,186 m | 28 m | −0.50 m | +0.10 m |
| Mountain foot | +2,200 m | 0 m | −0.50 m | +0.10 m |

## Terrain and cameras

The plain extends 3,200 m from the town centre along each axis.
The mountain mesh starts at radius 2,200 m. The ridges have no gates or props.
The shader applies at least 82% haze at that radius. It lightens the peaks in `ch1`.
The [terrain check](verify_out/terrain.log) recorded the same three meshes for all five chapters.

| Quality | First peak | Second peak | Third peak |
|---|---:|---:|---:|
| High and Medium | 292.04 m | 298.94 m | 311.43 m |
| Low | 274.32 m | 298.94 m | 310.59 m |

```text
Mountain radius 2200.00 peak 311.43
terrain ch1     092bfd41d1b28f28a400dd384815baed025db1a2080854f52812509b9e4c3628 draws=terrain,valley,farHills PASS
terrain ch139   092bfd41d1b28f28a400dd384815baed025db1a2080854f52812509b9e4c3628 draws=terrain,valley,farHills PASS
terrain extra1  092bfd41d1b28f28a400dd384815baed025db1a2080854f52812509b9e4c3628 draws=terrain,valley,farHills PASS
terrain extra2  092bfd41d1b28f28a400dd384815baed025db1a2080854f52812509b9e4c3628 draws=terrain,valley,farHills PASS
terrain extra3  092bfd41d1b28f28a400dd384815baed025db1a2080854f52812509b9e4c3628 draws=terrain,valley,farHills PASS
terrain meshes built=3 terrain=77a5a6bc99ff valley=40305713f1ce farHills=4bd044fd0e98
```

Only **Valley Aerial** changed. The old frame cut off Maria and the distant canal end.
The new eye sits at (−890, 2000, −350) and faces (−370, 0, −100).
The `ch1` altitude limit now permits 2,000 m. Its wide shadow map spans 2,240 m to include Maria.
The other four chapters retain their camera settings, fog and exposure.
An early version removed trees from all chapters. This raised the largest Extra 1 difference to 14.05 units.
The shared mesh now marks those trees. Only `ch1` hides them to clear the canal and gate district.

## GPU profiles

Chromium used ANGLE D3D11 on an NVIDIA GeForce RTX 3090. Laptop and mobile simulate their target resolutions on the same GPU.
The benchmark follows the default chapter. Mobile samples a shorter interval.
The [desktop log](verify_out/desktop-gpu/desktop-gpu.log) records the first peak miss and the repeat.
The first run averaged 4.931 ms. Its 19.172 ms peak exceeded 16.7 ms. The table uses the repeat.

| Profile | Viewport | Seconds | Samples | Mean ms | Limit ms | p99 ms | Peak ms | Peak limit ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-gpu | 2560x1440 | 60.0 | 3605 | 4.775 | 11 | 9.499 | 17.242 | 16.7 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3611 | 3.310 | 16.7 | 6.717 | 10.754 | 22 | 60.0 |
| mobile | 844x390 | 39.4 | 2364 | 3.132 | 33.3 | 8.929 | 15.895 | 50 | 60.0 |

## Colour and snapshot checks

Pillow measured mean RGB bytes in four equal horizontal bands.
The last columns give the largest absolute difference from the 12 target values in each WorldSpec row.
The limit is 10 units. The targets did not change.

| Chapter | Top | Upper middle | Lower middle | Bottom | PNG max | JPEG max |
| --- | --- | --- | --- | --- | --- | --- |
| ch1 | 75.53/122.49/148.15 | 45.67/73.25/91.04 | 36.96/59.64/63.50 | 30.78/53.01/36.15 | 6.14 | 6.09 |
| ch139 | 104.09/106.49/79.89 | 87.92/88.72/67.12 | 77.07/79.90/45.29 | 62.06/76.68/22.34 | 2.93 | 2.95 |
| extra1 | 166.65/179.86/161.70 | 173.10/176.44/170.80 | 155.69/158.08/143.76 | 156.50/159.96/127.96 | 8.57 | 8.52 |
| extra2 | 38.74/33.20/42.87 | 49.35/31.17/31.78 | 73.34/42.25/31.98 | 34.49/31.13/41.42 | 5.25 | 5.22 |
| extra3 | 222.85/225.41/223.68 | 216.00/218.77/216.38 | 204.36/208.05/204.31 | 90.46/103.61/82.59 | 5.45 | 5.76 |

Each delta gives the absolute difference between whole-frame channel means.
The reference for each row is `.tmp/snapshot_v9/screenshots/chapter-<chapter>.jpg`.

| Chapter | PNG mean RGB | PNG delta RGB | JPEG delta RGB |
|---|---|---|---|
| ch1 | 47.234/77.096/84.708 | 1.339/1.639/1.677 | 1.367/1.608/1.731 |
| ch139 | 82.786/87.948/53.657 | 0.502/0.502/0.742 | 0.503/0.509/0.791 |
| extra1 | 162.986/168.584/151.055 | 0.448/0.498/0.588 | 0.556/0.497/0.722 |
| extra2 | 48.979/34.438/37.011 | 0.793/0.279/0.130 | 0.749/0.294/0.048 |
| extra3 | 183.421/188.959/181.740 | 0.974/0.579/1.486 | 1.219/0.737/1.704 |

## Changes to the checks

The [audit](verify_out/audit.log) measures the generated geometry. The following rows list each new or revised assertion.

| Check | Previous condition | Current condition |
|---|---|---|
| Layout | Two subsidiary rings | Town 470 m, district 65 m, Sina 161.2 m, Rose 520 m, Maria 880 m |
| Wall panels | No radius check on the mesh | Exactly three radii for full panels, no 322.4 m ring, Maria top at 50 m |
| Tree | No clearance check against both walls | 180 m to each wall in XZ |
| Maria | No separate check | Four lintels at the angles above, with the specified widths and heights |
| Gate district | At most 2% of the walled area | Keep the cap and require less than 0.01 percentage point from 0.8% |
| Lots | Wall and gate exclusions | Require canal exclusions too |
| Canal length | At least 1,600 m | Exactly 3,000 m |
| Bridges | At least three | Exactly 11 |
| Samples | Three positions | Nine positions, including both Rose crossings, Maria and both ends |
| Water and banks | Drop of 0.4 to 0.8 m | Water at −0.50 m and crests at +0.10 m |
| Width | 28 m at +700 m, otherwise 16 m | 0 m at tips, 28 m in basins, 30 m at Rose and 16 m elsewhere |
| Terrain | Three identical draws across chapters | Also check radius ≥ 2,200 m and maximum height of 220 to 320 m |
| Walls by chapter | No draw count | One combined draw in `ch1` and none elsewhere |

The minimum roof clearance remains 3.5 m. The district props must stay inside the wall with a 2.5 m margin.
The audit also retains the profile limits and the checks for 30 distinct labels.
An independent ray check sampled the centres, sides and crowns of Maria's four openings and Rose's four water arches.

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

The [tour strip](screenshots/flythrough-strip.jpg) contains six 800 × 450 frames from the desktop tour.
The source frames are `verify_out/desktop-gpu/fly_1.png` through `fly_6.png`.
Each desktop PNG measures 2,560 × 1,440 pixels. Each gallery frame measures 1,600 × 900 pixels.

## Commands and exit codes

PowerShell ran the checks from `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world`.
The shell set HOME to the demo directory. It set TMPDIR, TEMP and TMP to the local `.tmp` directory.
It used `MSYS_NO_PATHCONV=1`, the local `.npm` cache, the local `.npmrc` and `C:/Users/Nasal/AppData/Local/ms-playwright`.
The table uses shell notation for the environment variables.

| Command | Exit | Log or result |
|---|---:|---|
| `npm run build:dev` and `npm run build` in `source`, twice | 0 each | 102,238 B production, 132,330 B development, 131,245 B readable |
| `Get-FileHash -Algorithm SHA256` and byte comparison | 0 | Three matches |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/desktop-gpu --profile desktop-gpu` | 0 | [Log](verify_out/desktop-gpu/desktop-gpu.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop` | 0 | [Log](verify_out/laptop/laptop.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile` | 0 | [Log](verify_out/mobile/mobile.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/ch1 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=ch1"` | 0 | [Log](verify_out/chapters/ch1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/ch139 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=ch139"` | 0 | [Log](verify_out/chapters/ch139.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra1 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra1"` | 0 | [Log](verify_out/chapters/extra1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra2 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra2"` | 0 | [Log](verify_out/chapters/extra2.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra3 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra3"` | 0 | [Log](verify_out/chapters/extra3.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/ch1 --profile desktop-gpu --poses 6 --skip-bench --query "chapter=ch1"` | 0 | [Log](verify_out/views/ch1.log) |
| Repeat the desktop command above | 0 | [Both runs](verify_out/desktop-gpu/desktop-gpu.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html` | 0 | Offline production checks |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs` | 0 | Controls and chapter selection |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/hours.mjs` | 0 | Five chapter checks |
| `node source/terrain.mjs` | 0 | Five identical signatures |
| `node source/audit.mjs` | 0 | Geometry, size, chapters and labels |
| `node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile` | 1 twice | [Desktop peak above 16.7 ms](verify_out/audit.log) |
| `node --input-type=module` | 0 | Ridge heights and opening checks |
| `ffmpeg` with Lanczos scaling | 0 | Preview frames for comparison |
| PowerShell with System.Drawing at quality 94 | 0 | Five chapters, six views and the tour strip |
| `python` with Pillow and hashlib | 0 | Palette, snapshot and SHA checks |
| `git diff --check` | 0 | No whitespace errors |

The six initial preview runs exited 1 because the shader assigned a value to an immutable variable.
The revised shader uses a mutable haze value. All repeat captures passed.
An early audit counted the side blocks of the Rose arches as ring panels. The check now requires equal radii at both ends.
The first ray check used the Rose crown height at the keystone. The repeat check used the lower edge of the keystone.

Both STE scripts returned 0 for each document. The checks found zero hard violations.

```bash
for f in README.md WorldSpec.md VERIFY_REPORT.md
do
  python "C:/Users/Nasal/AppData/Local/hermes/skills/writing/asd-ste100/scripts/ste-lint.py" "$f"
  python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" "$f"
done
```

## Assumptions and limits

- The brief sets the town radius to 470 m. This replaces the 460 m cutoff in the approved scene.
- The tree distances use the ring centre lines. The area ratio divides the gate district outside Rose by the area inside Rose.
- The wall heights use local street levels. Gate widths use the inner face. The existing road angles also set the gates on Maria.
- A straight canal between two mountain slopes would cross Maria twice. The −800 m end stays 80 m inside Maria for a single crossing.
- The positive arm follows the original meadow direction. The water stays level. The survey uses bank vertices and the nominal mountain radius.
- The distant ridges serve as a backdrop. Heavy haze obscures the mountain contours in Valley Aerial. Flower Slope shows the skyline.
- The chapter comparisons use the first view. The gallery uses the six `ch1` views and the desktop tour.
- The close views retain the cropped crown and dark branches. Grass reaches a lower window beside the gate in Outer Gate.
- The profile times apply to this GPU. The builder samples each tour at 0.1 s intervals.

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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg`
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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/VERIFY_REPORT.md`

## SHA-256

The 45 rows cover three HTML files, two guides, the verifier, the source files, 12 gallery images and 11 evidence frames.
The list excludes this report and the runtime logs.

| Absolute path | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `7c55b8325ff2d7d0f20cd122395cd9641c083c16b1f1d70b56169eecdf05e4a8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `5431545f4e1b810e28ec5f22730d709936c031e9f823444ad96caefb7e591652` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `598a605651e73b79d89fc9713239c4faf7e68deea1597097f65ee421d828dcba` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `1459d4287b7eea58f68c747da46f08c9fb1e1efc90fe1540d203e8ffcaa618a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `fe62bde849f73ecb76a68eeac66a4545d12a4f69982cfc0fd150425b5ba1c892` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `44d1156ccbf9073fb1a1a4a8c4145a343d449d89eb1e211de009db8e074bfc47` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `a5dd5d9701c91e279a23b5088c7bda92e2eaecdfd811705576538043dd9f7893` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `c28a137b4db098d1ebc4ae0ef8293aa98e95b74e52d2d5f0ab21ebb28147e1cf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `0e1c1ce1c0af907444c1656d8716c1fd8e89a8a30f668d81d7a712490da17c26` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `b80c89eb5ec557a635734cba21977979a8b76243435cd72416a9d71f2c6111f6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `07354fe679ccdac49d83fd8e0a68da235315aaf01e3e32e485f1a55ce198775c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `7557c33722a8654c3701eff3e0766436dc5975d1e7c2e3bf210ec4eaf96a9e9d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `1a49aa6c682c0e49606cfcf819ab1d86178c369ff214dde9322bcea5fb1daba8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `f7332d9acb812a13b3e7a3ee93e636921429c49a599f5703123317d5fa8dfe11` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `6c8779ce01b8203ef4de397df7e92c81e61d54142c6aff07161765389b000a21` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `75e791b8b3509de24c96cc32e39c2c779aa9d2a6759a1fe2612021956529cbd3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `e39854c38c94db3a52f52d151c6223f418fe3fdecf719744cc591f1cbc77ff48` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `6afa3c023bc23a8a57b604269b5daefd2beca15f48cffd649e3905abc1640254` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `69bf2a946bab19df7e818029d9fe6d59ce6a39c192eeb46f3ca7eb89fc1da95d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `e8608c19873ea358e5dbd767ec0a3f094c951f9a668557f4db60c911e1c8cdc8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `44e29cb6148a379f206695189cd00856836fc730980c076ebc4e67db52b5b44e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `57f568bc575709f98038edd2f31b496f46c124ff4fe63b44182fde302713d247` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `0d4d37dd511f0671907cb9adefdae2b21ef39cd4d2d20fc4e1caa0fb79211e44` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `61779448af4af5c9ed8af4d11f0aba7af642e1f8f3a14fea2db6b42182995685` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `bde478729b0c5c1cac18465866f1af45504638f801df947e462aa5a9858745ff` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `55bb7887375191e1064f3170bd71309d4cb97365e7839079dfae7f287fd2263c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `c3e6c73e5b91ec8f3941157995d6f6fa9e4bbe33c3cfcab2bc2f2a2669257cb2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `27f5c37df3011e2ada77c388fa1eaec6f00f9a0c3ff0153cd9bd343c149b07d4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `4955482cd1a28d721c77c3227ed2b93684c1b2e2c8eb2bbb4abb8f361417ff4f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `f6650d74ea6b9c053df8e56aabfab7692c7fef3d418efd50085fd9cfb9d621f1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `05dfb9b9e588a6fe3dfb695384597036f48ea38b35939188b97cebfb3e765c92` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `aac7d4e2f65fb186ffdad3ac92fcb38d6834fb35f4717a1a62aa823d520b4fc3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `072d88f7c6e18d03bb23f72a11ce50b29d16e86ab7827e37157b6216726c16a6` |
