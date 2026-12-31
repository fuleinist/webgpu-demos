# Under the Tree verification for v7

## Results

The production file contains 100,900 bytes. Gzip at level 9 gives 42,592 bytes.
Two builds produced identical bytes for all three pages. The audit found no external references.
The source keeps the existing WebGPU render loop. The new `ch1` geometry lives inside `wall()` and `city(D, 0)`.
No new arrays, objects or closures enter the steady frame path.
The four other chapters match `.tmp/snapshot_v6/screenshots/` within 0.27 mean RGB units per channel.

### Scene 1 (`ch1`) wall gate, hamlet, windmills and canal

| Feature | Value |
|---|---|
| Gate centre XZ | `(34.01, -181.11)` |
| Gate-to-tree distance | `184.28 m` |
| Gate opening | `8.2 m` wide x `14.1 m` stone lintel frame with `9.6 m` double oak doors, transom beam, iron hinges and full-height forged portcullis |
| Guardhouse | `7.2 m` wide x `2.7 m` tall x `3.15 m` deep (`18.17 m` total top), three embrasures, corner pilasters, shallow terracotta roof, two flanking wings |
| Hamlet houses | 12 total (6 left, 6 right), `6.9-8.6 m` tall, `9.2-12.6 m` deep, plaster walls, terracotta roofs, chimneys |
| Windmills | 2 octagonal smock mills, `16.5 m` tall (55 m left) and `17.2 m` tall (60 m right), rounded slate cap with hood, 4 3D lattice sails |
| Canal width and level | `16.0 m` wide straight reach (flaring to `30.0 m` at wall), water at `Y = -0.50 m`, domain-warped ripples, east bank cut for `Wall Meadow` view |
| Canal wall arches | 2 elliptical arches replacing segments `186` and `187`, `13.5 m` wide, `7.8 m` crown, `3.0 m` pier, pale dressed limestone voussoir rings and pilasters |
| View 6 renamed | `Hill Crest` to `Canal Arches` (30 unique labels preserved) |

### Scene 1 (`ch1`) cameras

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Wall Meadow | `17.5, 29.5, 27` | `2, 25, -180` |
| 2 | Flower Slope | `18, 26.5, 24` | `-1, 26.5, -2` |
| 3 | Outer Gate | `33, 44, -60` | `34, 15, -181` |
| 4 | Wall Walk | `130, 68, -115` | `-22, 18, -184` |
| 5 | Valley Aerial | `165, 180, 115` | `0, 35, -480` |
| 6 | Canal Arches | `-110, 54, -62` | `-84.7, 5, -187` |

### Non-`ch1` snapshot comparison vs `snapshot_v6`

| Chapter | Mean RGB delta (R / G / B) | Max delta | Limit |
|---|---|---|---|
| ch139 | `0.087 / 0.061 / 0.005` | `0.087` | `2.0` |
| extra1 | `0.087 / 0.005 / 0.114` | `0.114` | `2.0` |
| extra2 | `0.036 / 0.130 / 0.266` | `0.266` | `2.0` |
| extra3 | `0.043 / 0.141 / 0.087` | `0.141` | `2.0` |

### Hill and driveway

| Chapter | Paving removed | Kerb blocks removed | Street lamps removed | Remaining paving and lamps |
|---|---|---:|---:|---:|
| Extra 1 | One procedural ring, 4,604 nominal sectors on the hill | 169 | 11 | 0 |
| Extra 2 | One continuous cracked surface | 0 | 0 | 0 |

Neither scene used separate paver meshes. Extra 1 used radial rows from radius 11.8 m.
For the hill through radius 70 m, rows 8 through 47 contribute `sum(floor(4.2 × row))` sectors.
This count includes partial edge rows. Extra 2 used noise with no countable tile boundaries.
The v5 fence omitted 11 of 180 segments and one of 12 lamp sites.
Surface 12 still serves the wall and city. Surface 19 still serves vehicle lights and military searchlights.

Each scene has one gravel drive. Its width increases from 5 m at the crest to 7 m at the foot.
The drive starts at (0, −6), reaches (0, −70) and continues through a gap in the groves to (0, −232).
The hill section measures 64.00 m in plan and 68.99 m along the terrain.
The full centreline measures 247.62 m in plan with 0.01 m sampling along Z.
The shader blends gravel into the existing terrain, adds two ruts 1.70 m apart and excludes tufts from the road.
The lowest sampled camera heights within 4 m of that line were Y = 35.87 and 45.60 m respectively.

Extra 1 retains the iron fence, hedges and benches. Three parked cars flank the drive near the gate.
Extra 2 retains both eight-wheel launchers, their tanks, debris and two military searchlights.
Cracks and loose rubble cover the damaged drive. Smoke Towers now looks down the slope.
No scene includes people.
I moved Smoke Towers to (−40, 58, 14) with target (10, 29, −70) to show the drive.
The two earlier chapters retain their original cameras.

### Aircraft and bombs

| Property | Result |
|---|---|
| Aircraft | 48 tailless X-47B style aircraft, 156 triangles each |
| Dimensions | 18.90 m span, 11.60 m length, 1.40 m centre section, 1.73 m including the inlet |
| Shape | Faceted grey upper panels, darker underside, 45° outer sweep, pointed tips, W trailing edge and exhaust trough |
| Markings | WGSL five-column stencils for N3 on both tips and NANY and 505 on the centre |
| Bomb | 180 triangles, 2.40 m long, 0.32 m body diameter, 0.68 m across tail fins |
| Detail | Ogive nose, tapered tail, four tail fins, two strakes and a faint hot tail |
| Instance | 156 + 3 × 180 + 60 effect triangles = 756 triangles |
| Motion | Six headings, 30 m/s, 60 s crossings, 144 releases per minute |

The mesh counts exclude the two triangles behind the detail view.
I consulted the [X-47B reference](https://bavovna.ai/uav/x-47b-ucas/) and used the supplied image for the model.
The upper markings face away from observers on the hill during part of each crossing.
Night Siege and Air Raid show the same mesh from above in an inset. The bomb profile uses a separate scale.
The inset disappears during the tour and when the camera leaves the fixed position.
The full-size models remain small over the distant city. Smoke can hide them.
Each group keeps the original roof, phase and 0.72 s release interval.
The bombs retain the 9.81 m/s² fall, 0.42 s flash, eight sparks and 3.6 s smoke puff.
Fall times range from 2.19 to 3.49 s. At 60 Hz, each of 3,600 samples had five to nine bombs in flight.

### Giant tree

The summit stays at Y = 22 m. The highest leaf now reaches Y = 190 m.
The tree measures 168 m, four times its earlier 42 m height. The audit checks the actual mesh against 160 m and the specified height.
The eight crown tiers, buttresses, bark and boughs share the scale change. The rear roots follow the ground.
The cut retains its original profile and 4.3 m recess.
A section through the two rim meshes at Y = 22 measures 6.26876 m between the inner edges.
The lower edge at the apex rises 6.20987 m. The clear opening remains **6.27 m × 6.21 m**.

The 20 birds circle at radii of 97.54 to 141.14 m. Mean heights lie 9.34 to 19.47 m above the crown.
A 0.42 m bob keeps their centres 8.92 to 19.89 m above it. Wing beats repeat every 0.5 s.
The sampled tour clears the trunk and crown limits by 2.81 m or more.
The closest orbit lies 5.15 m from the 600 samples, before wing motion and bobbing.
Both checks use the final aerial eye at X = 212 m.

The close map spans 192 m with 260 m depth around (0, 106, 0). The wide map retains its 1,440 m span.
I projected all tree vertices into both maps. Maximum offsets from the centre stayed below 0.4485 and 0.4038 of map width or depth.
Both fit within the 0.49 sampling limit. Fog density starts at 15.5% of the base value and reaches full strength at radius 460 m.

### Extra 3 cameras

The 60-second tour visits each eye at 10-second intervals. All five chapters have 30 distinct labels in total.

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Giant Tree | 118, 86, 235 | 0, 99, 0 |
| 2 | Hollow Arch | 16, 28, 34 | 8, 25, 16 |
| 3 | Trunk Ascent | -54, 43, 35 | 0, 112, 0 |
| 4 | Lost Streets | -70, 74, -215 | 0, 28, -700 |
| 5 | Ruin Aerial | 212, 303, 60 | 0, 58, -100 |
| 6 | Crown Flight | 116, 183, 80 | 0, 148, 0 |

## Terrain and city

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

## GPU profiles

Chromium used the NVIDIA GeForce RTX 3090 through ANGLE D3D11.
The laptop and mobile profiles simulate resolution and quality on that GPU.
The requested benchmark runs use the default chapter. The mobile harness samples a shorter interval.

| Profile | Tier | Pixels | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps |
|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560x1440 | 60.0 | 3611 | 4.658 | 11 | 8.923 | 16.524 | 16.7 | 60.0 |
| laptop | 1 | 1920x1080 | 60.0 | 3614 | 4.447 | 16.7 | 8.214 | 10.842 | 22 | 60.0 |
| mobile | 2 | 844x390 | 39.2 | 2353 | 3.033 | 33.3 | 8.826 | 12.743 | 50 | 60.0 |

All 9 reports from Audit Round 2 show zero page errors, WGSL errors and WebGPU validation warnings. The offline production check recorded zero network requests.

## Colour checks

The table gives mean RGB bytes for four equal horizontal bands in the gallery.
The last two columns give the largest absolute channel difference from the approved render targets in WorldSpec.
`ch1` uses the v7 vista hero target re-pinned in Round 2. The four other chapters retain their v4 targets.
The PNG comparison uses the chapter captures before JPEG export.

| Chapter | Top | Upper middle | Lower middle | Bottom | Gallery max | PNG max |
|---|---|---|---|---|---|---|
| ch1 | 70.33/116.28/142.68 | 42.59/70.34/88.89 | 37.37/60.43/61.75 | 29.24/52.00/34.43 | 0.09 | 0.00 |
| ch139 | 104.04/106.44/79.90 | 86.24/86.92/64.19 | 77.09/79.87/45.28 | 61.76/76.55/22.30 | 0.00 | 0.19 |
| extra1 | 166.35/179.42/161.31 | 171.70/175.01/168.90 | 155.53/158.00/143.65 | 156.58/159.92/128.01 | 8.46 | 8.51 |
| extra2 | 39.20/33.94/41.89 | 49.37/31.17/31.64 | 70.21/40.04/31.61 | 33.64/30.68/40.78 | 5.82 | 5.74 |
| extra3 | 221.43/224.24/222.26 | 214.79/217.64/215.13 | 203.05/207.45/202.23 | 90.52/104.18/81.40 | 4.23 | 4.29 |

## Evidence

Each chapter capture has 2,560 × 1,440 pixels. The gallery uses 1,600 × 900 JPEGs at quality 94.
The strip contains six 800 × 450 panels. The two earlier chapter covers remain unchanged.

| Chapter | View | Path |
|---|---|---|
| extra1 | Memorial | [`verify_out/views/extra1/pose_1.png`](verify_out/views/extra1/pose_1.png) |
| extra1 | Iron Fence | [`verify_out/views/extra1/pose_2.png`](verify_out/views/extra1/pose_2.png) |
| extra1 | Vintage Cars | [`verify_out/views/extra1/pose_3.png`](verify_out/views/extra1/pose_3.png) |
| extra1 | Stone Streets | [`verify_out/views/extra1/pose_4.png`](verify_out/views/extra1/pose_4.png) |
| extra1 | City Aerial | [`verify_out/views/extra1/pose_5.png`](verify_out/views/extra1/pose_5.png) |
| extra1 | Spire Overlook | [`verify_out/views/extra1/pose_6.png`](verify_out/views/extra1/pose_6.png) |
| extra2 | Night Siege | [`verify_out/views/extra2/pose_1.png`](verify_out/views/extra2/pose_1.png) |
| extra2 | Launchers | [`verify_out/views/extra2/pose_2.png`](verify_out/views/extra2/pose_2.png) |
| extra2 | Air Raid | [`verify_out/views/extra2/pose_3.png`](verify_out/views/extra2/pose_3.png) |
| extra2 | Burning City | [`verify_out/views/extra2/pose_4.png`](verify_out/views/extra2/pose_4.png) |
| extra2 | Fire Aerial | [`verify_out/views/extra2/pose_5.png`](verify_out/views/extra2/pose_5.png) |
| extra2 | Smoke Towers | [`verify_out/views/extra2/pose_6.png`](verify_out/views/extra2/pose_6.png) |
| extra3 | Giant Tree | [`verify_out/views/extra3/pose_1.png`](verify_out/views/extra3/pose_1.png) |
| extra3 | Hollow Arch | [`verify_out/views/extra3/pose_2.png`](verify_out/views/extra3/pose_2.png) |
| extra3 | Trunk Ascent | [`verify_out/views/extra3/pose_3.png`](verify_out/views/extra3/pose_3.png) |
| extra3 | Lost Streets | [`verify_out/views/extra3/pose_4.png`](verify_out/views/extra3/pose_4.png) |
| extra3 | Ruin Aerial | [`verify_out/views/extra3/pose_5.png`](verify_out/views/extra3/pose_5.png) |
| extra3 | Crown Flight | [`verify_out/views/extra3/pose_6.png`](verify_out/views/extra3/pose_6.png) |

[`screenshots/chapter-extra1.jpg`](screenshots/chapter-extra1.jpg) · [`screenshots/chapter-extra2.jpg`](screenshots/chapter-extra2.jpg) · [`screenshots/chapter-extra3.jpg`](screenshots/chapter-extra3.jpg) · [`screenshots/pose_1.jpg`](screenshots/pose_1.jpg) · [`screenshots/pose_2.jpg`](screenshots/pose_2.jpg) · [`screenshots/pose_3.jpg`](screenshots/pose_3.jpg) · [`screenshots/pose_4.jpg`](screenshots/pose_4.jpg) · [`screenshots/pose_5.jpg`](screenshots/pose_5.jpg) · [`screenshots/pose_6.jpg`](screenshots/pose_6.jpg) · [`screenshots/flythrough-strip.jpg`](screenshots/flythrough-strip.jpg)

### Visual review

The isolated visual reviewer passed the gallery and 18 chapter views with zero critical, zero major and four minor findings.

- Distant bombs can blend into embers. The inset shows the markings and fin profile.
- The hollow looks more symmetrical than the folded roots in the reference.
- Aerial views show repeated roof shapes and a circular city edge.
- The three cars share one boxy body shape.

The still images cannot establish motion quality or exact dimensions. The mesh measurements and sampled tour checks complement the visual review.

## Commands and exit codes

I ran Bash in `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world`.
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
| `cd source && npm run build:dev && npm run build && cd ..` twice | 0 each | index 100,900 B, dev 129,819 B, readable 128,734 B |
| `sha256sum index.html dev.html readable.html` and `sha256sum -c` | 0 each | Three matches |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/desktop-gpu --profile desktop-gpu` | 0 | [Log](verify_out/desktop-gpu/desktop-gpu.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop` | 0 | [Log](verify_out/laptop/laptop.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile` | 0 | [Log](verify_out/mobile/mobile.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/ch1 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=ch1"` | 0 | [Log](verify_out/chapters/ch1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/ch139 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=ch139"` | 0 | [Log](verify_out/chapters/ch139.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra1 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra1"` | 0 | [Log](verify_out/chapters/extra1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra2 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra2"` | 0 | [Log](verify_out/chapters/extra2.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/extra3 --profile desktop-gpu --poses 1 --skip-bench --query "chapter=extra3"` | 0 | [Log](verify_out/chapters/extra3.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/extra1 --profile desktop-gpu --poses 6 --skip-bench --query "chapter=extra1"` | 0 | [Log](verify_out/views/extra1.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/extra2 --profile desktop-gpu --poses 6 --skip-bench --query "chapter=extra2"` | 0 | [Log](verify_out/views/extra2.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/extra3 --profile desktop-gpu --poses 6 --skip-bench --query "chapter=extra3"` | 0 | [Log](verify_out/views/extra3.log) |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html` | 0 | Offline production checks |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs` | 0 | Controls and chapter selection |
| `NODE_OPTIONS='--import=./source/angle.mjs' node source/hours.mjs` | 0 | Five matching views |
| `node source/terrain.mjs` | 0 | Five identical signatures |
| `node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile` | 0 | Geometry, size, chapters, labels, colour and timings |
| `python -X utf8 -` with Pillow | 0 | Ten gallery exports |
| `node --input-type=module` with local measurement scripts | 0 | Rim section, shadow bounds, drive length, scatter parity and release counts |
| `python check_report_hashes.py VERIFY_REPORT.md` | 0 | All 52 rows match |
| `git diff --check` | 0 | No whitespace errors |

Each verification run sent stdout and stderr to the linked log.
The desktop and laptop runs before the final camera adjustment also returned 0.
The first controls run returned 1 because the desktop and touch checks used the previous hero coordinates.
I updated those two expectations and retained the movement thresholds.
An early preview tried to call a private function and returned 1. The replacement used the chapter selector and returned 0.

I ran both commands for each of `README.md`, `WorldSpec.md` and `VERIFY_REPORT.md`.

```bash
python "C:/Users/Nasal/AppData/Local/hermes/skills/writing/asd-ste100/scripts/ste-lint.py" "$file"
python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" "$file"
```

All six lint runs returned 0 with zero hard violations.

## Assumptions

- The hill ends at radius 70 m. I measured width across X and counted the curved extension to the first city street.
- I treated the military searchlights as equipment. The baseline contains fuel tanks on the launchers and no separate tracked vehicle mesh.
- I used the supplied image for the silhouette and the brief for dimensions and marking text.
- I used an orthographic detail view to make upper markings legible from below. It adds no controls.
- I used the approved render table for the 10-unit check. The original art includes greyscale sources with different lighting.
- I used the default chapter for the six gallery poses and strip. I retained the v5 covers for chapters 1 and 139.
- The camera tour checks use 0.1 s samples. Frame times describe this host and driver.
- SHA-256 covers the build, source, guides, gallery and 18 view captures. It excludes the report itself.

## Absolute paths for changed deliverables

```text
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg
```

## SHA-256

The following 52 rows identify the verified files.

| Absolute path | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `3164c870c2a728cde169d41a1c9eadcb92ef9a9df2eb953fde973c43f060551f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `4791c603c76191c76e2abefd6ae9d031cc36c29888a9cbdb45cb5b36d25ff644` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `4be04561454b615965fc53928d23cb53dcbf1407c868e39fa679d9f55b72478f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md` | `1652d23de12d5793b8f1970e08ac4e22aa2dae9b531524e306047cda0c46a6eb` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md` | `fbad54cbbeec08ab7984e6085c15b0b329db84d7ca1effc7ce330abc4491bae1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `0097922ddd4f8e4efb7608fc6e42eb483a1a6eb6b399dc3c75b495dd45088883` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `72400fd2adaa4023348fd054a3313c994b2828ff1fd96107d91b716fa09fcb81` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `ba6ad4397f62a6305f002fe34dc1677d41a789177d59fd361bab4a5384ac93eb` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `d7cf0df7e2ffd0ab0540db805f746a32de8266143aac8b562979bb950e4d690c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `27126fd209f6bd79345b425896a31b6fcdaeabdfb1eeb6b0fcfde1ef67e9733e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `affdd2b2b1b95b76af1195c1f081395b1e61b8d1c42ea17091aa77673cc16247` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d2a67176d2e8c92f8ffbd24d0e531052d5117cfbe25609f65f2fe83d602b6a07` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `2319e977214dd589273e188be412f5076b55ee625e42a6a6bc4d9909a00189dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `8f20a5e6cb00770e1854ac13c9868587965d56b03046266727bc659a20e7695f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `65e4387e2544418f2924f7b9c2e057044f58d69d072759ebd7a56a602d497b98` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `879cb08361ac0cd0e7a7c91b2925cb0deb3d147fa655dd078cb0f400032b9cb1` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `92e6557380b452b3f215b26cd815b9e29f1c30c7b47e1fd1387a73a86551f098` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `3a5e84b8b1b0fd1c74e287f02bc55da8f1a08f2db2852dc11b868e0eb35092a4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `09a965b85fde2843bb1086b19abecea9d1a6feff9e8e65392cd2c5961424de90` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `3c5dabfc90a4659a636c8a48171cdab41330016259f0d49b1d0f23d2916c8fd9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `cc54749b52d57ab326745ae81c6551ad2dc82b68188216a53143aa17237873b9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `ebcfccd5187cc95d1ade61435d7328afba49c9938397c2c5f1a8fc590f7a4b6f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `e49522cea6d0bd9b7a05f8696e1270362392a66c990e333b57c8e3eab703ab6c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `3ab6b7e91923157225c1f79378e78a6b7a7e500dffea7ab1e36782f45ffdae45` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `705426d28909fb113f7f5c4d597bc2d7f0bbf1b4e9a00c07bab6a2436d149171` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `b623088a1982aa8b0fdbdf4505f32778eb50e1e711383a20b6e043301a3fda28` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `8ed6257c18a58d1cc95e0a228e567bf24f31824424a94967eaedc57797b63d80` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `4f5d303f9e74c432eaed979f8d12e0ad5ad1264c6a12ba80582fdb2f5b149fee` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `685b4d04e104684bc4d18f6bdf772c271c22947610eb23219d822884bc9a254b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `3026d4bb26ef02814b630d327825d3605ba791c63d1d025e0b88e27fa52009d0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `4f4a2bf79792abb100515d2beb7673679352b15f80f0c53b11e5d78dbc77da75` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `25aae71b92246f03c45a1d2b9a8fcec887a8734fb92b58b7cc42933c0ccd04da` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `a93ae034d1a6c72de8dcdc1c1e8b44c6157fb926981f518d7b0fcea495f125ff` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `4e8dce86e92bb755228ae62f01d464bace291fcf5e3ec87ecc0687d0c0c579aa` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `1b4007f7995599cd8c5f04ac9e49234a282f9a9aaac166ce5579e9d31c1b86ce` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `dc619819aab519f5c4c618474f473d275e7783e91977619e3ec2d0296ce452c2` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `cd66d3503bd11810a667be3592fe60d690f79336296a27fa1898b2b2c17b4995` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `d0df59583d83eb3bb51863cd2c32adb9651f821321d992bcd5722fa60bb1d958` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `75c5a45440ed805c36eb13d3ab0c7f4652638616649c476bf35cd70325073248` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `4e11be65004753c8886880a55219d4901f045247082f6fc8b9a8a0f171ba4091` |
