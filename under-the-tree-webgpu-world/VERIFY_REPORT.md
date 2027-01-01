# Under the Tree verification for Round 8

## Result

Round 8 covers the Scene 4 night war and the Scene 5 ruin ground on branch `feat/under-the-tree-scene1-canal-shiganshina` at base `2e01d9f`.
The audit found no Critical defects. It closed two earlier Minor defects (D15, R3-11).

Scene 1 keeps 12 houses, 2 windmills and 0 cars. Extra 1 keeps 3 cars and Extra 2 keeps 2 launcher vehicles.
The Extra 2 fire line varies in radius by 10 to 16 m. Its base height varies by 1.9 to 2.8 m. Sprite alpha and colour vary per sprite.
Moonlit crowns in Extra 2 use a cool tint and a moon rim light to separate foliage from grey rocks.

### Surface detail

The normal images for Iron Fence and Trunk Valley show a smooth transition from the trunk into the main branches.
The probe checked all 23 branches. The maximum radial error at 1,084 vertices near the trunk was 0.334°.
The windows follow each leaning face in Burning City and Lost Streets.
The probe checked 35,764 sides in `extra2` and 18,312 sides in `extra3`. Each grid ends on a whole bay.
The minimum dot product between a decoded normal and the face normal exceeded 0.99996.

The curved wall walk now uses arc length and radius. Tile courses follow a constant slope on each spire face.
The probe checked 38,598 roof faces in the first three chapters. Each face had a constant outward or upward shading normal.
Slabs use a local plane for the stone pattern and three projections for grain.
The three weights in `triMap` each reach one third at equal inclinations.
The close views showed no visible blend bands or duplicate grain on the metal, leaves or rubble.
The probe matched all 30 camera entries in `WorldSpec.md` and the six gallery labels in the project guide.
The initial menu now reads Trost Overlook for view 4. The runtime menu already used this label.
Only this label changed in each page after the first round of tests. The comparison used every byte of each build.

### Camera motion and clearance

The probe measured the angle between consecutive forward vectors at 120 Hz. It also checked the endpoints at 0 and 60 seconds.
The Trost tour now interpolates angles and pauses its pan at Valley Aerial. Its maximum yaw rate fell from 393 to 25.2 degrees per second.
Hollow Arch now aims twice as far along the original sightline. The camera turns more slowly as it passes the opening.

| Chapter | Round 6 turn before → after (°/s) | Closest tree (m) | Closest lot (m) |
| --- | --- | --- | --- |
| ch1 | 149.3 → 21.5 | 7.04 | 20.92 |
| ch139 | 18.9 → 18.9 | 2.31 | 17.51 |
| extra1 | 26.9 → 26.9 | 12.97 | 21.80 |
| extra2 | 11.4 → 11.4 | 9.41 | 13.04 |
| extra3 | 52.2 → 23.8 | 6.70 | 52.52 |

The clearance probe sampled distances to triangles at 60 Hz. It used chapter scales and static foliage.
The closest wall was 17.24 m away. The giant tree kept 3.86 m of extra clearance beyond its radial limit.
The frustum check found no rejected block inside the view at either aspect ratio. It excluded the separate meadow rule for hidden roofs.
Seven frames around each target view showed no sudden change in crown, roof, paint or haze detail.
The largest step in frame mean was 0.191 on a 0–255 greyscale. Local shimmer can escape this measure.

### Round 5 close views

The ten historical comparisons used the Round 4 and Round 5 captures.
The columns give the mean and standard deviation of Y′ on a 0–255 scale. Each arrow points to the Round 5 value.
I found no new fog wash. Round 5 left the sky and haze equations unchanged.
The largest change occurred in Hollow Arch, where the lighter bark fills most of the frame.
Mean Y′ rose by 3.65 and the standard deviation fell by 0.92. The arch still separates clearly from the trunk.
All other standard deviations changed by less than 0.5 on the same scale.

| Chapter | View | Mean Y′ | Standard deviation |
| --- | --- | --- | --- |
| ch1 | 2 | 70.37 → 70.35 | 41.53 → 41.54 |
| ch1 | 3 | 68.04 → 68.04 | 26.05 → 26.04 |
| ch139 | 2 | 71.72 → 71.69 | 35.72 → 35.77 |
| ch139 | 3 | 86.92 → 86.92 | 32.30 → 32.30 |
| extra1 | 2 | 146.87 → 147.00 | 63.89 → 63.41 |
| extra1 | 3 | 169.44 → 169.54 | 55.59 → 55.24 |
| extra2 | 2 | 42.39 → 42.56 | 24.93 → 25.26 |
| extra2 | 3 | 40.95 → 40.84 | 16.63 → 16.63 |
| extra3 | 2 | 54.70 → 58.35 | 42.71 → 41.79 |
| extra3 | 3 | 188.69 → 188.67 | 76.65 → 76.69 |

Round 5 left a short shading edge at the branch bases in Extra 1 and ch139. Round 7 closed this item.
The JPEG comparison below uses the v13 covers in `../.tmp/snapshot_v14/screenshots/`.

## Trost

| Measurement | Result |
| --- | --- |
| Arc radius R and offset d | 240 m and 120 m |
| Centre XZ and sweep | (34, −416) m and 240° |
| Mouth and maximum width | 415.69 m and 480 m (86.60%) |
| Ends on Rose | (−173.85, −536) and (241.85, −536) m |
| Gate tip XZ | (34, −176) m |
| Origin to arc centreline | 177.39 m |
| Origin to nearest wall projection | 171.85 m |
| Origin to nearest city vertex | 177.46 m |
| District, inner and total lots | 925 + 8,010 = 8,935 |
| Rose, curved panels and gate flanks | 295, 55 and 2 |
| Road gates | Two 9 × 15 m openings, at Z = −536 and −176 m |
| Canal crossings | Twin arches at X = −96 m and Z = −536 and −214.26 m |
| Maria | One band at Z = 7464 m |

The wall measurement includes the gatehouse. The street measurement excludes the walls, outer hamlet and canal.
The 104 m ring shares the arc centre. Two avenues cross at XZ (34, −376).
The generator reserves the plaza, canal, bridge ramps and drive on all five street plans.

| Site XZ in m | Margin to arc in m | Smaller margin to arc or Rose in m |
| --- | --- | --- |
| Keep (66, −376) | 188.78 | 160.00 |
| Bridge (−96, −482) | 94.21 | 54.00 |
| Bridge (−96, −410) | 109.86 | 109.86 |
| Bridge (−96, −340) | 89.41 | 89.41 |
| Bridge (−96, −270) | 44.51 | 44.51 |

Margins start at each centre. The geography check also tests the outer corners of all four ramps on each bank.

## Geography

All chapters share summit XYZ (0, 22, 0), tree XZ (0, 0) and centroid offset (0, 0) m.
Foundation centres span X from −1458.5 to 1526.5 m and Z from −1287 to −196 m.
The mesh limits include turrets and debris. The box area includes the streets.

| Chapter | Lots | Mean XZ | Mesh X min, max, Z min, max | Box m² | Gap m | Props m | Rose, Trost, gates, band | Signature |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ch1 | 8935 | 38.14,-860.79 | -1465.93,1533.89,-1294.46,-191.05 | 3310029 | 177.46 | n/a | 295,57,2,1 | 5a0531742236 |
| ch139 | 8935 | 38.14,-860.79 | -1465.93,1533.89,-1294.46,-191.05 | 3310029 | 177.46 | 129.74 | 0,0,0,0 | d04e505c2f86 |
| extra1 | 8935 | 38.14,-860.79 | -1465.71,1533.67,-1294.24,-189.47 | 3313626 | 177.46 | 20.42 | 0,0,0,0 | d04e505c2f86 |
| extra2 | 8935 | 38.14,-860.79 | -1466.68,1535.01,-1294.04,-191.33 | 3309977 | 177.46 | 69.89 | 0,0,0,0 | d04e505c2f86 |
| extra3 | 8935 | 38.14,-860.79 | -1470.99,1538.9,-1299.26,-190.07 | 3338570 | 177.46 | 114.50 | 0,0,0,0 | d04e505c2f86 |

`geo.mjs` counts both gate flanks with the curved panels. Only `ch1` draws walls, gates and the band.
The new tours match the original camera positions at all 120 Hz samples.
All 30 views retain distinct labels. The builder checks 600 samples per tour.
The first chapter retains Wall Meadow, Flower Slope, Outer Gate, Trost Overlook, Valley Aerial and Canal Arches.

## Scene 4

The `airborne` shader in `source/src/shaders.js` gives parts 0, 1, 2, 3 and 14 a black finish.
The shader varies linear RGB (0.018, 0.018, 0.020) with the normal.
The wings have no stencil, decal or marking. The inset remains absent.
The v12 mesh used IDs 2 and 3 for the bombs. IDs 15 and 16 preserve their paint and flight.
A check reversed this ID change and found identical mesh bytes and indices for a fixed target.
Roof selection follows the new lots. The flight, release and impact equations retain their v12 values.

| View | Build | Aircraft pixels | Mean Y′ | Maximum Y′ |
| --- | --- | --- | --- | --- |
| Air Raid | v12 | 1023 | 122.77 | 220.50 |
| Air Raid | v13 | 990 | 16.22 | 17.43 |
| Close | v12 | 232241 | 126.18 | 231.28 |
| Close | v13 | 232241 | 13.68 | 17.49 |

The offline probes froze both clocks at 1.45 s. Each 1920 × 1080 frame has a separate depth-tested aircraft mask.
The mask excludes bombs, effects and pixels with partial coverage.
The close camera tracks the first bomber from 14 m east, 20 m above and 14 m along positive Z.
The close view shows a black wing, inlet and exhaust. The terrain and fire remain visible behind it.
Y′ uses 0.2126 R + 0.7152 G + 0.0722 B on the final 0–255 RGB bytes.

## Scene 5

The hill, plain, streets and ruin tops share grey stone, dirt, moss, spall and cracks in world coordinates.
The shader applies the same 0.46 light factor without radial darkening.
The hollow keeps its local shadow.

| Offset from arc | Ground pixels | Mean R / G / B | Largest channel change |
| --- | --- | --- | --- |
| 5 m inside | 352348 | 126.49 / 147.44 / 120.87 | 0.00 |
| 50 m outside | 355230 | 132.00 / 153.25 / 126.17 | 5.80 |
| 120 m outside | 353582 | 134.89 / 155.31 / 129.50 | 8.63 |
| 250 m outside | 352210 | 137.96 / 157.80 / 133.14 | 12.27 |

Each camera looked down from Y = 155 m. Four sectors cover angles ±60° and ±90° from the positive Z axis.
The table weights each sector by its visible pixel count.
Each sample covers an 8 m wide band around the stated offset. The masks select floor ID 24 inside and terrain ID 2 outside.
The first row covers open pavement 1 to 9 m inside the edge. These four rows include shadows.
The largest change in the original eastern sector alone was 4.10 units in blue at 50 m.
Distant samples brighten as fog blends into the plain. The palette and the 0.46 light factor stay identical.
In that sector at 40 m inside, 18,964 visible street pixels average 126.11 / 142.42 / 123.42 under mixed light.
The 7,835 sunlit pixels there average 136.87 / 156.95 / 132.08. Ruins cast shadows across this street.

### Drive

Scenes 3, 4 and 5 use the same centreline and width in metres.

```text
X(Z) = 0.21 Z smoothstep(68,110,−Z) (1 − smoothstep(176,232,−Z))
W(Z) = 5 + 2 smoothstep(6,70,−Z)
```

The route runs from (0, −232) to (0, −6) m. It narrows from 7 to 5 m toward the tree.
The plan length is 247.62 m at 1 mm steps in Z.
The drive crosses the floor mesh at (−35.63, −186.32) m, 58.87 m from its start inside the city.
The shader paints the same corridor on the floor and terrain. It clears ID 3 along the curve.
Scene 5 uses broken slabs, moss in the joints, cracks and stone chips at the edges.
The generator also clears large debris and conifers from the route.

## Checks

| Gate | Exit | Evidence |
| --- | --- | --- |
| build:dev and build | 0 × 2 | Production, development and readable pages under 150 KB |
| desktop-gpu / laptop / mobile | 0 / 0 / 0 | Timing table below, zero peak misses |
| Chapter covers | 0 × 5 | One PNG each |
| Chapter views | 0 × 5 | Six PNGs each |
| test.mjs | 0 | Offline index.html, zero external requests |
| controls.mjs | 0 | Input, storage, URL overrides and recovery |
| hours.mjs | 0 | Five matching captures |
| terrain.mjs | 0 | Three mesh hashes and one signature |
| geo.mjs | 0 | All ordered foundations match |
| audit.mjs | 0 | Geometry, car counts (0 / 3 / 2), profiles, colours, labels and bundles |
| Tour probes | 0 | Position, orientation, frustum, clearances and five strips |
| STE lint | 0 × 8 | Both copies of the linter checked the three project documents and the Round 7 report |

| Profile | Viewport | Seconds | Samples | Mean ms | p99 ms | Max ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-gpu | 2560x1440 | 60.0 | 3606 | 3.754 | 6.466 | 7.390 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3615 | 2.802 | 5.770 | 8.864 | 60.0 |
| mobile | 844x390 | 39.3 | 2360 | 1.849 | 5.096 | 6.572 | 60.0 |

All three profiles passed on the first run with zero peak misses.

ANGLE D3D11 used an NVIDIA GeForce RTX 3090. Laptop and mobile simulate viewport and quality settings on this GPU.
The benchmarks cover the Scene 1 tour. The other chapters use desktop captures.
The average limits are 11, 16.7 and 33.3 ms. The peak limits are 16.7, 22 and 50 ms.
All captures have zero page, console, WGSL and validation errors.
The source comparison shows no changes to `render()` or `frame()`. The changes add no allocations there.
The chapter checks retain RGB distance above 15 and luma separation of at least 7.

| Page | Bytes | Gzip bytes |
| --- | --- | --- |
| index.html | 113243 | 47334 |
| dev.html | 144955 | 55944 |
| readable.html | 143870 | 55527 |

| Chapter | Mean PNG RGB | Y′ | JPEG mean change from v13 |
| --- | --- | --- | --- |
| ch1 | 51.10 / 79.34 / 86.21 | 73.83 | -0.21 / -0.25 / -0.28 |
| ch139 | 83.63 / 87.35 / 52.56 | 84.04 | +0.24 / -0.43 / -0.38 |
| extra1 | 162.87 / 168.43 / 150.55 | 165.96 | +0.17 / +0.25 / +0.01 |
| extra2 | 47.80 / 33.75 / 36.91 | 36.96 | -0.03 / +0.06 / +0.58 |
| extra3 | 183.13 / 188.57 / 182.87 | 187.01 | -0.57 / -0.67 / -0.58 |

The terrain signature matches v13.

`911d36878be88d7aa620bea0c45c0277285782dc4a04087f2686bba68bd96d66`

The mesh prefixes are `terrain=77a5a6bc99ff`, `valley=0564abae50c8` and `farHills=4bd044fd0e98`.

## Assumptions and limits

The 360 m value retains the locked foothill mask and gate reach. The wall uses a separate 240 m radius.
The drive length measures the horizontal plan. The ground comparison uses visible pavement at the boundary.
The shoulder chips use shader detail. The camera probes run in temporary copies of the development page.
The laptop peak can vary between runs. Sampled clearance cannot rule out all contact between samples.
The earlier aircraft and ground probes retain their historical values. The Round 7 captures cover the standard cameras and tours.
No terrain work needs deferral.
No staging or commit occurred.

## Evidence

The captures use `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out`.
Each profile log uses `verify_out/<profile>/<profile>.log`.
The other logs use `verify_out/<gate>.log`, `verify_out/probes.log`, `verify_out/ground13.log`, `verify_out/sectors13.log` and `verify_out/parity13.log`.
The STE logs use `verify_out/ste-<tool>-<file>.log`.
The gallery contains 11 images at 1600 × 900 and a 4800 × 450 strip of six tour frames.
The desktop strip uses `verify_out/desktop-gpu/fly_1.png` through `fly_6.png`. The PNG copy is `verify_out/desktop-gpu/strip.png`.
The verifier skips tour frames during chapter checks. A local copy of the development page sampled each chapter separately.
Each `verify_out/views/<chapter>/strip.png` shows 30 frames from 0 through 58 seconds at two-second intervals.
The local probes use `.tmp/r7/`. The file `check.log` contains the geometry and UV results. See `bounds.log`, `motion.log`, `clear.log`, `temporal.log` and `after.log`.

## Commands

Run the build commands from `source/`. Run the other commands from the project directory.
Use the ANGLE import for the browser checks. Use the profile names in the table above.

```bash
cd source
npm run build:dev
npm run build
cd ..
export NODE_OPTIONS='--import=./source/angle.mjs'
node skill/scripts/verify_world.mjs --html dev.html --out verify_out/$profile --profile $profile
node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/$slug --profile desktop-gpu --poses 1 --skip-bench --query "chapter=$slug"
node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/$slug --profile desktop-gpu --poses 6 --skip-bench --query "chapter=$slug"
node source/test.mjs index.html
node source/controls.mjs
node source/hours.mjs
unset NODE_OPTIONS
node source/terrain.mjs
node source/geo.mjs
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile
```

## Changed and generated deliverables

- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/VERIFY_REPORT.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/.tmp/q10-loop/round-07.md`

## SHA-256

The manifest has 164 rows. It covers both guides, the pages, source, verifier, gallery, captures and probes.
It excludes the two reports and runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `20ed9217c01eafe4a531f657b003717cd9cb6447ba5696ceae4e6be34d30f6a7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `b650e6de3e5144f3fafe1101eea190a2e97726b9e421dbae2a53cbfde1e1abdb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `c0bf4025d6e4cefc320ba31b247046b866bead508fdd6c83b2bf807df2bc9e01` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `99f7797e3a968a68c668e34aab7be501d8015e52d1af3620961718fb93334f9e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `6b360c0e290c2b3859338ff781f259584bbd13de94d12b9107062491567a1d7e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `f1e234aa6c0868f2626a2e96af14aa02124cb865efdbc97fd87fb14a0fe7c164` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `3505f5f858a5f3b1dbc5f290b9f55db19eea430515e4dc5a932addfee99fcec7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `e75f0e8d3d892ac3d733f4b1f0aa5154ab76c2bb77bb51ba9a2150a63023b1e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `7df77242aa66838f26e06547f4129dee762141ca6896817a5b6c42545105f0c6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `fe6f8e999cdb33ba4d7797e8320d417341e1430859115d7718f38a286e021de5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs` | `dd7076110ed29fb03034bc60816a90ce21675face86e881c1d9181b3a0749b61` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `3d17a16109ba4c763cf77f5369e6ee189d857461b3b32312075097eb2db06fc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `1f8a70e723459c5297e79496ed1f86ea3928ba6c32a5c9aa69fd9ffc91dd5a6b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `f30c51e66364e462556a5aa1059e446d1a4acde5c97fb3ff11d20e77cfd4c92f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `14817077fa58129987d7dbefe6431395905f18bf7b2e504c05abadac221c9a33` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `7dc4fb4f43978a79a85e14aba08c7d6748152de59998242fb14dc46d29ef5cc4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `aa2a827e97fc93faea07a53f24eaca7973c5eee105ec592ef997002a5a7b5925` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `aa0d42e01218736b47402973a2634c7d3cdff36252ba34023eccdbbcc68756ec` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `294c3f9f5f36582797fe518f04a2adf1912aa2e388a2af97a68d4ec1d902cee1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `ed65997ad1804200138ccd44283fd74e30aa28b890d5f84e8176e2a7db025a01` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `a47f668b5c0397bee499ec57ce01363e3d62653737cb4b8e8b2df881849f4a9c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `b82869c44853883b8a20bc40807c7e4a5c682ed4febc2eddf2f2915a88b79e7b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `2a9e4452372d749d5273108e6e85b0607eb74eae29e87eb22a91ac40de6d6867` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `fb1edea5fc455ee569a1a2ce19fa19fd1eafd9e15927808dfa852ee6c970c30a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_1.png` | `0ad2a381e1834f0d97d8da75afead0902807dd2852c6f94ede6cd31a8aaa253b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_2.png` | `19cd67a32b1bb0faabf6017b928caaccf3e4480b124bc1454c7363443d1ec765` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_3.png` | `cb358087323559daef3d3e41ee8d636f55137c79eecc9959d0958a2e56663af6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_4.png` | `3866621d81ee92a925cc6f0cb7b996691881b5127287fb11fc308f86e17874e1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_5.png` | `e2e03993aab487e64daf7afff2860b0ccb60aaa53cb45aaff1227cedc4496325` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_6.png` | `8f0cb62d4dfe42761e4fe903b495b6bf0fdbe15ad438ba3fe7361765c5f8ca58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_1.png` | `7ffa97874afe141fddd96f6185e57530aac6e4b2e3775abb388c210e51d94cff` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_2.png` | `de9aa77f260ef71c23c695090aa096017426b74ad5a2d63dee3fad71aac64064` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_3.png` | `0095f976ab235abcf98ad3ba6155daa70db3eaf38e0dc70b85de2bffa5931448` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_4.png` | `dfc5016630ee23b1382abbf570415c727d2074888858c2d83d7d5e9368400619` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_5.png` | `b307a3ec9710d31307987b39bb5bb908b832dce18c270a29fb1150f5debad0cf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_6.png` | `13929e216e7352a99206e31cac5d400caca69397c5305f93d1ac379339934cad` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `5b0b711d5960c9ecb446845d08aaa391186690661fba0741d033bd8adee9fea3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `2042668e4fa47ba2f5ef241b3b6c5cdb138ca246abb1c7a0b94c33c7703cfa4a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `cfd6f7f3f9aa2d74442b174106b148f82653c823c10de7495dd327816de1efd2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `8065a0c1c61e68732c23c8117a29e4199ea91414c4cdc8de272781953d0424fc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `09e0cdcbff3061a979a8dab44c438f48f7dd51919f4409b852dd20ab46e5e711` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_1.png` | `f3b549e3a10eaccce8e74bb650158024f66fe07c5c19d3c64846ba7da4274cd5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_2.png` | `4a7935756036e171abfc288d16faa4140452afc7ea57418ee28955cbe04459d7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_3.png` | `754981b0a589ab83823f48450ea2044ca1fd8cbe40c7418c1b171a3d8a25ce22` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_4.png` | `d628aa243371b55450ffeba2eaca2be720b4524ae5c6d3c268fea9d05b891e36` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_5.png` | `59d27adbd22a27bbfc4e48383cab85106e16d70e71fabac62057e181e69e82b4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_6.png` | `7ac61f2c83746f11e000128d0d377f170c603b641ad38b4a38b1dd4c7007ba40` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `27e52f9afc2b10172a66fee0a88fcb0442a2953e5c80b5e86b8432c9e10fade5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `eb09767d511c17688255e5f6bc2848ed8c9387ea4198844d0fdf788d67fd198d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `8244cc82aad04442c89520883736f3d201cf3c58c8da9d5d4c9fd1dd37744127` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `bbaef8c23d07505e26599ab1309638af7c5648680f3d30c3425a2655ff218865` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `dd8c81896d194f0b989171be4d44ce3432d8f1e95464e73508469079082c8a79` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `23f6e760699b4d16aedd1267383b25035d2c62cd7db6910718d57ce3a7ae7f74` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `5da191a46471246ab255cbb4e212a8898fc3519014640a25cb33f828a2a176bf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `4468dd3df6aa44e8aa4c4d084b9d157a3ca1e790dc857e03a88b257de12bb6bc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `b0a21044f72d2ce7023f26fd5ca35087ae0ac0c02eab03b4fd68b843ce29729d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `a74c76677e7c39b6ea6b2c4c0614de3f74f41616e9505b2a374d4bdb498f0b33` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `4f717e163466f27ce27b9c91b5e86219f431444ce9716c8c66bdf34402c9aefd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `9d938769fd4c816aa468c26b56abadf83f4d2b04ecfdad171d9abe960bfe8fab` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `3358f9ad04b06fa66938236930edd4405cf1f5fa0063abba151023395bec1e0a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `dbd00618751b832ec6176c1a5538491f4e98cd92d5ca233f910a16fdba8f5e16` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `e2e4f271d054d58b86f237d600ed6490813ff512a083a2a861ff7aaf1f8b3c6d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `1e8951b0c0c080f215a175b5f0739aa3bc561aa360b161819cd4c664669d9f80` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `6f2c1456ec825c11d96be1b7c8961e5f19b774d087c524ae3c08da6bffb7a238` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `4358f2cfd575a73f2c4a857a03f38f720b46e921f04af6bab31616de5a277164` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `c471a130899d979618c7f8dd6f78e96fe5c1eba7c4f9a79fe0b9a21aee97647d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `02afdd6eb3cb0f05c17873f4641a32031ef73589d22a5c6cc559d1784beae5df` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `f486e66b68775d770f7aea329944bb6d6529dab9564964fc618f3e4e1f882d6a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `c592be1c6ee486376a78cc9ae20002f185a69bef6c4f72553e47b6e9902b0683` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `7c87e72a6a868b1a68479dccb158f06c788e477d102babfa6dd93f51d95a4702` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `c13fe9e57ad9b741ab341da18b6387edb668854e39f38e065ed7a32147f6a772` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v12-close-mask.png` | `d6c8d5e2273a36ab7e5fb020e6ef984a1b738432511bf5d20469113ccd918545` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v12-close.png` | `39d79649e5ad654a67477b44ed2dffdd5e03a7fce360c7642b6bbbcff7c138a6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v12-raid-mask.png` | `42cd7048796afaeba3bcd18bf5ce765b401889ab6d59fb75ffa961d5cdfeaad7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v12-raid.png` | `ad24c7227152a17aa019645db2792b9888b9561a39f83dd0908ba978306acac8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-close-mask.png` | `d6c8d5e2273a36ab7e5fb020e6ef984a1b738432511bf5d20469113ccd918545` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-close.png` | `07e42a563e65ad30c85450b24563168e183b7bc2a7daa4b5b2cc8a255ce4c5e8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-drive.png` | `91f0296b984a6c193efeea7fd0fae3c4023a02899ea3b01cce378ebd3992cf9f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-edge-5-mask.png` | `20e024bfea37f54859e917eaf755cc70dc07b964c007f5d5c150a5610fac6746` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-edge-5.png` | `d87409808a05cca497ee45a51080e1a35607e1b6b007f5901246dfae0d98c11d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground-40-mask.png` | `3612c7e629fd2ea2cd690a5135b1ccfbb62abe2e745e7d5807d9373698ce8741` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground-40.png` | `9b9fdb084ac5619800b5f0ebe61d15f819ec9d145b23536e7046bded0804f5b4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground120-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground120.png` | `3a2c2ceedca3739d0feb82d98c9fab2db5fff89d1a259bb8f4516a74ba81ea17` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground250-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground250.png` | `df0f4a08fc9b8869496f35567f66de420693028f4c9d38b032eddda19f43b854` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground50-mask.png` | `2ccdeb7c05da423740a76c8ea1203e36ea3df79c03cf2991c8eb55c9f681a253` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-ground50.png` | `260dc659eb2f53da1524d7e1f8d8f8f04f10cba53b4e36657d5bf52adf0cb052` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-join.png` | `b27ea734d98bd9bda894bf3fe84cec36a9ccf6a7f119c0b83cc56ed95c316a83` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-raid-mask.png` | `506caf29e0d77919dcd6a6967111e5e688c73631227ef0f92c79042cfb970e09` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-raid.png` | `b01f6ffa4818d1d71b3f38ddb5f3ad489acabcd8439b1bd9918d8286ecad18f9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d-40-mask.png` | `c7d0927e94e4ef7b1bed0bcb71274a446db9c96f17d7f530b1ddc668b1b0d1ec` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d-40.png` | `a1edd6ab9928afd8f7adba6c50d578444710d9001cad1b0424d1302c10cc5766` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d-5-mask.png` | `8d76ad2e13d9ceff5f0b88660be540c76c779ae1343299f4311d2ce9122d090e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d-5.png` | `d868db12b3de1dc97b18670240b220553d64942e55b1fd289d8befe1cff7b65e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d120-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d120.png` | `2ea116d8e6c0d82e379002c0195a07e26c47dfe095e781676efe7881323c591b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d250-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d250.png` | `44b2e0f5da3b3574d028bbd1922e3ea1c6f8bf61ee89876171fe53c9eb61a41e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d50-mask.png` | `3c1a3c82f522b7b796fe990a5f36970c2ddc1bff0de8b2b9ecd2afb8e07eafc2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-60d50.png` | `b89eec8f9aebdc10acf439f18e5b44e722ae67fb4f62a5e6e2239687b1717238` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d-40-mask.png` | `b23b75ee47ece98f671baad5bf760c744c7f50839e190c163e2e1d941118010f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d-40.png` | `27f9b091f801c3617471c6381ec8780df0d414ce8f1df468323584d9c847a64b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d-5-mask.png` | `5716c56d5cdb3b91a27e27b1113112483e2d51edaae388bdb91ecea8fa2a901c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d-5.png` | `611be1a58fa4e933b16628757d7e2a8f3c8eaa2b3d2ab92e69f39e5612664e66` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d120-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d120.png` | `07bb7570f63baae76e8d5a1e74a07423743dddd34ba8d25d2878799873c891b0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d250-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d250.png` | `8956837ffca5de8d5c2fb537979a853020197a3c14bfa5fad6984db0e379cf59` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d50-mask.png` | `3551a876cb326dfc31bcb4f87acb4edfb2cee433d18947ab4300db7da6fd10ed` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector-90d50.png` | `f34720067bf992137090c603de101665e24cf3e15a5d2d4ccac80625bce313b1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d-40-mask.png` | `4c11bd09c4e2638fa46cbfd48e7ea31388456cffc9f3a580df3fc1bff3ab3438` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d-40.png` | `84f32580a81d179ccf0a784ede546ab8270c3d140ab0db5a68fd280238e9a748` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d-5-mask.png` | `0b3615cd0afbfce028cb64cb5bddcc2be297b500795e6b1d28761720ce392559` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d-5.png` | `3bc685dfbbd5458da7e7a479cb710feee2b6dcad4db58c6a94295852b2cb2c98` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d120-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d120.png` | `8063a793f1f56e9a2004c663c665a2664260a2ed0f9181c2164102a362b1f6c7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d250-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d250.png` | `cfaad76d26df74cbfd4b942d69b0e213312cff2b6810c4286164261223e8b7d7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d50-mask.png` | `7bba5ad1ea29482e5c3c946330cdc26061b58712db992d5b768407025faefd97` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector60d50.png` | `de309d6381e9ae158ef1d61828498d94d2c876ceb1731737a87c03c96f7e5a11` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d-40-mask.png` | `3612c7e629fd2ea2cd690a5135b1ccfbb62abe2e745e7d5807d9373698ce8741` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d-40.png` | `9b9fdb084ac5619800b5f0ebe61d15f819ec9d145b23536e7046bded0804f5b4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d-5-mask.png` | `20e024bfea37f54859e917eaf755cc70dc07b964c007f5d5c150a5610fac6746` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d-5.png` | `d87409808a05cca497ee45a51080e1a35607e1b6b007f5901246dfae0d98c11d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d120-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d120.png` | `3a2c2ceedca3739d0feb82d98c9fab2db5fff89d1a259bb8f4516a74ba81ea17` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d250-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d250.png` | `df0f4a08fc9b8869496f35567f66de420693028f4c9d38b032eddda19f43b854` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d50-mask.png` | `2ccdeb7c05da423740a76c8ea1203e36ea3df79c03cf2991c8eb55c9f681a253` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sector90d50.png` | `260dc659eb2f53da1524d7e1f8d8f8f04f10cba53b4e36657d5bf52adf0cb052` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-slabs.png` | `6f04fcee8a83584a25dd9bbc4956db89642dcfc5a3ba65d4a308b88920d1fff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun-40-mask.png` | `cb3db2140e819814010ff25f0cf1e87f4e976097e5169deb57fa5c6e0bc0ef5c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun-40.png` | `9b9fdb084ac5619800b5f0ebe61d15f819ec9d145b23536e7046bded0804f5b4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun-5-mask.png` | `bbc9e4c162059a4ae86ce397782f19ebfe577b3598b93788f6a5965d63ceedf2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun-5.png` | `d87409808a05cca497ee45a51080e1a35607e1b6b007f5901246dfae0d98c11d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun120-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun120.png` | `3a2c2ceedca3739d0feb82d98c9fab2db5fff89d1a259bb8f4516a74ba81ea17` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun250-mask.png` | `e474a175f992442a69e502e42d7748076f7b37bd4715cf7c03ed2b7ff55231c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun250.png` | `df0f4a08fc9b8869496f35567f66de420693028f4c9d38b032eddda19f43b854` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun50-mask.png` | `2ccdeb7c05da423740a76c8ea1203e36ea3df79c03cf2991c8eb55c9f681a253` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/probes/v13-sun50.png` | `260dc659eb2f53da1524d7e1f8d8f8f04f10cba53b4e36657d5bf52adf0cb052` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch1.jpg` | `3e68deb4f22d619b69963401d7fc3b2b709e3c67d41d2d41751f96eb3cd7bf09` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch139.jpg` | `324c8a7e79ea2090c575ee2c6a31c872f24256d13b5d2fd542b18e90e3281670` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra1.jpg` | `9b148692725578fb0d91d21d3ea98d1eb03968b267f4257462c60e07e357b38c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra2.jpg` | `25e4947b39e10d83c9347964ac6ec85c6bec7d2cee40c98eda2abaf8e81553f0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra3.jpg` | `046ecca69be73882071a42490bc80de5139169f781b326aa905933c9bf16a4ed` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/strip.png` | `df4343851dca58361e0b01b51da8b92fcf1e4488c91d77c85f63d0279623aedf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/strip.png` | `54dd870e5f6f7d73fd9ee43e07ed23fb6c07ef4adb07ada5d46a7da2da355c38` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/strip.png` | `7ce0612e59ff1f3700a160910d9dedae52cffae84d10657371265c44ad08c095` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/strip.png` | `afcbbc45ae1f449459b66d8055df6766ad5495881eb3aee512abad34cc1cfdc3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/strip.png` | `28d737caf7228ec1967f10b037e2e6315826175dccb1594d7dd456b63abcedc2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/strip.png` | `44f3f1aa461b3bdb44a8464dcf302ea796a63171f3dd3b92d0b120341ae6db09` |
