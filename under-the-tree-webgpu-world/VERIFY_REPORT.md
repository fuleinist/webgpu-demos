# Under the Tree verification for v7

## Results

The production file contains 100,137 bytes. Gzip at level 9 gives 42,326 bytes.
Two builds produced identical bytes for all three pages. The audit found no external references.
The source keeps the existing WebGPU render loop. The new `ch1` geometry lives inside `wall()` and `city(D, 0)`.
No new arrays, objects or closures enter the steady frame path.
The four other chapters match `.tmp/snapshot_v6/screenshots/` within 0.28 mean RGB units per channel.

### Scene 1 (`ch1`) wall gate, hamlet, windmills and canal

| Feature | Value |
|---|---|
| Gate centre XZ | `(34.01, -181.11)` |
| Gate-to-tree distance | `184.28 m` |
| Gate opening | `9.0 m` wide x `15.0 m` tall frame with `12.15 m` double oak doors, transom beam, iron hinges and portcullis |
| Guardhouse | `7.8 m` wide x `3.8 m` tall x `3.3 m` deep, three embrasures, corner pilasters, shallow terracotta roof, two flanking wings |
| Hamlet houses | 12 total (6 left, 6 right), `6.9-8.6 m` tall, `9.2-12.6 m` deep, plaster walls, terracotta roofs, chimneys |
| Windmills | 2 octagonal smock mills, `16.5 m` tall (55 m left) and `17.2 m` tall (60 m right), rounded slate cap with hood, 4 3D lattice sails |
| Canal width and level | `14.0 m` wide straight reach (flaring to `26.0 m` at wall), water at `Y = -0.50 m`, domain-warped ripples |
| Canal wall arches | 2 semicircular arches replacing segments `186` and `187`, `5.5 m` radius, `10.0 m` crown, `4.0 m` pier |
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
| ch139 | `0.028 / 0.006 / 0.037` | `0.037` | `2.0` |
| extra1 | `0.084 / 0.010 / 0.113` | `0.113` | `2.0` |
| extra2 | `0.108 / 0.091 / 0.273` | `0.273` | `2.0` |
| extra3 | `0.049 / 0.145 / 0.093` | `0.145` | `2.0` |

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
| desktop-gpu | 0 | 2560x1440 | 60.0 | 3606 | 4.682 | 11 | 9.028 | 11.338 | 16.7 | 60.0 |
| laptop | 1 | 1920x1080 | 60.0 | 3612 | 4.394 | 16.7 | 8.103 | 9.895 | 22 | 60.0 |
| mobile | 2 | 844x390 | 39.1 | 2344 | 4.447 | 33.3 | 9.257 | 12.939 | 50 | 60.0 |

All 11 reports show zero page errors, WGSL errors and WebGPU validation warnings. The offline production check recorded zero network requests.

## Colour checks

The table gives mean RGB bytes for four equal horizontal bands in the gallery.
The last two columns give the largest absolute channel difference from the approved render targets in WorldSpec.
The PNG comparison uses the chapter captures before JPEG export.

| Chapter | Top | Upper middle | Lower middle | Bottom | Gallery max | PNG max |
|---|---|---|---|---|---|---|
| ch1 | 70.34/116.28/142.68 | 42.57/70.32/88.88 | 36.31/59.61/59.83 | 29.22/51.98/34.34 | 67.75 | 67.77 |
| ch139 | 104.04/106.44/79.90 | 86.24/86.92/64.19 | 77.09/79.87/45.28 | 61.76/76.55/22.30 | 0.00 | 0.16 |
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
| `cd source && npm run build:dev && npm run build && cd ..` twice | 0 each | index 87,781 B, dev 110,107 B, readable 109,022 B |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `d7f67e8dcede08e586dc3d14bdec4798447839e4c9a734689bb856d5dd8730cf` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `9fccf7e39c285f9f00f24b27f87276a6f44b52370bb71996263bba9f3a0a5316` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `446d27093bd8f457005006d50ac0ac4c5ce45f5884d330013aa934545063e520` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md` | `1652d23de12d5793b8f1970e08ac4e22aa2dae9b531524e306047cda0c46a6eb` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md` | `6424c56ac73525ea5a5de6c1bc8a476a4efdc89c1d18125eba5aeb72f82dfb17` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `527d520a8f142b6576090d389fede74b121db2a8745153e86f8c938a345f094e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `c01c6c5cb928bb5d135e6904c6bd2fd1f318c987ef5db851208f358dff5161ae` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `27126fd209f6bd79345b425896a31b6fcdaeabdfb1eeb6b0fcfde1ef67e9733e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `174f545827cea68d313f54b06be14864248d83a744c1eed20fb173d713c0b7d5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d2a67176d2e8c92f8ffbd24d0e531052d5117cfbe25609f65f2fe83d602b6a07` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `2319e977214dd589273e188be412f5076b55ee625e42a6a6bc4d9909a00189dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `8f20a5e6cb00770e1854ac13c9868587965d56b03046266727bc659a20e7695f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `65e4387e2544418f2924f7b9c2e057044f58d69d072759ebd7a56a602d497b98` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `e0cdcba1d4478a972e3c627292ca380c370582c6835c61fe475126ff48170a62` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `9f46101efccd35328b3808ccd4b018780bc82a40c2fb75f78dc3b5b95af1c2cd` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `2bfa8e76c252ec6ffde522e9157d844fa579d88ebc8e0f7ce698987f18935414` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `937db51068c7fb8c2e8a31169d13189e17c5c89f43147194f93e6f21cb92105d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `48cdfa95ad4b873d42204895209bbf00751425afd863d21ca3e160d8ab4f63d3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `6767192d005fca0085c6798c29f06d899a6bc2d9abb5b3c72c26ead64d688dd4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `28eb0e2bba56816b28849b8b3666a117e2e4db98bf68610e0d276d0ac2b12b70` |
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
