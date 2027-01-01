# Under the Tree verification for Round 10

## Result

Round 10 is the final acceptance pass on branch `feat/under-the-tree-scene1-canal-shiganshina` at base `703e518`.
Two clean builds produced identical bytes. Every gate exited 0 on the final tree.
All ten audit rounds are complete (round-01 to round-10) with no open Critical, Major or Minor item.

Scene 1 keeps 12 houses, 2 windmills and 0 cars. Extra 1 keeps 3 cars and Extra 2 keeps 2 launcher vehicles.
All five chapters share the same footprint, 8,935 lots each, with walls and band in `ch1` only.
All intact walls fit whole window bays per side. Bridge ramps end flush with the bank coping at Y = -0.09 m.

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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `f351c4a1cc134c4cf7400ca7bfc785b8665a56c2d5d572a477a57ce09f8f9bc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `484129c77ba7edc2240198c07b530255a7e9f0d02f3310054cd36095bb64dc6d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `75372cff849d1ed547f58236d05f9fa445b72fbad9a0a6cb2e75b7a3172310a4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `99f7797e3a968a68c668e34aab7be501d8015e52d1af3620961718fb93334f9e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `9e0de10dd6182fd89b3023ba4b4c2305343b8e5badb943498418caa372d25169` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `6317d9e37dcf514cde18961f413ecb718921e5d262e149fddd6b841599cbb48c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `9dfdd88328c2e6f074769c91a858c6c949e9ee988e927945cac36690a4daa7ae` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `fe6f8e999cdb33ba4d7797e8320d417341e1430859115d7718f38a286e021de5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs` | `35c93b3303db57a902a5a154c6b01e6789062e51eda6884a5b0a4dc6bbf17cb1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `3d17a16109ba4c763cf77f5369e6ee189d857461b3b32312075097eb2db06fc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `8eda2765a68e88029cee6e6824f7288d6d432e217dd00ceac23cd42c0a60cc0f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `45363542c4514c1f640e47e99469922348189c33c37a6e286d34931704f77424` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `258767831ce7ee62ce20b9c5d0ac960a71345880b24b8ca84535511f1572c906` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `6f46806fe424d0cb34b07050b6ce7682de833754f86ea99d1fa77a6a97b18632` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `3e4429c644acb57263b5923edb936a3421f2bd05fe6ba7aeb4f2835f20e7ee06` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `74e411b5a63c9f63796e14720012b86686f73ebe04f27d286bb905e9911b2973` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `69de7521fcccb0f2587da33843796392988108f07ee695f187b249209cfabad5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `55a141621b9497551841ba5eaff69bcdf946995abb78a0c1dc0c7b77c0de58f2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `a8417012e4732990a4ba9f51a2897417e439d31a408368123e11929fcdba35e8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `c19d3c5e82fb8585022f2cc30a613726e1b98ec353919afb978a758a8d45660e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `0733a19fee720bb07ac49954bac0fbd89cf47696ac6ab468916640e507b7e059` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `1a9b1c96ca3f323f1973348bcd2e162cb4fc26ad5953afdd0762d5008ac8aad2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_1.png` | `3d396d934c746827c5a18a11975b28fa313842191bbdca777ba95c4a2792396f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_2.png` | `0cad9217c404a6323f4c30c5f60f4ceed37659af62469c95a911a967d281f142` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_3.png` | `d233addf0592bc588e010c8dec22cbf53890182c1ee07cf15fe0213e0a3369f3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_4.png` | `f94d5c83532824a120ddd4f779e7028a525b48804b0db73d8c36e9d264ad993c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_5.png` | `b2f3c3158e710c34a7f369288fb33e709c04a3c580ada60647e8f50076981f27` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_6.png` | `16b551b02f8e675d0f3a8ab0bd341106d996d7365d53cf8e3056e89389381d29` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_1.png` | `0834fd3f51058e026045909a34b1b919956e644353804f96d795f715aa508562` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_2.png` | `f0ed0873eb0fac1fad4127faed62bd1878f3c76b59134bf65edc633bfd637669` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_3.png` | `aa59a0989371cd88dd47af99ce47839c11de72de328ffe7e472cb6b6f232db3d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_4.png` | `73ab364f4cc39c24ee6762d409d78f062d3e586631881038c616fab6df530ec3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_5.png` | `48f7cecb224da62313f62cdd205726e5c7f608e2c806d8c21f7398f62c9974e5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_6.png` | `fd364bdf6d6b9c3b266f57c0dd2b51bcb93bfb7b3249b9c657b3baf63c4f7636` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `ba016feefbd758fea19049e7523441c49627dd6e6dbedcab768c8f67e7302e15` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `7223bfd53811b85fa0b8935ea8f0bd98e11db25781afa4276115dff9e7958537` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `cc833476a5f983bf0d932c64643435c28449a8ec83eef142ac1f774d4fd5b684` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `6800d3bfd752722d46913a9d44fb6f509ff4fc5fdb13dbd4ea57244386b9da3f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `c11498ab74f8a20a953b6462987b82058ea722501c6994e1e2c6e076bbe51810` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_1.png` | `50845cb5227bc1dc39bff15a7a5fb31897a39f979e3fe1bcb17262bb35ea4893` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_2.png` | `ad1b2adcb8f8646e1b631b611d881d909e2c4e6dc4ff6bdf40521849c55cc734` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_3.png` | `b3584111bdb0181b207e20d9cf4e1da9bd9a77b0a40505d0fda6b113b98006c9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_4.png` | `98a6f4f9db18d6a177ae5887d009ff384ca57ec696935baac9db3226272b2dea` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_5.png` | `9702876e7770be5d25f0eec1fc2e526c7b837e6aeb145a86a2d5df13cdb7d173` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_6.png` | `0ac9c1bcb266f9ea3569cc6f0b1043415ceca3c4b8de1b17a9e7b367fe067276` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `a0ee68683e503e424acaf1a038cde93f50cea4c6d7c8b5e6ec5a8ec1bd6f9223` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `fd7e8b81723d535f312c1ebf87a912a091d44bf35176b75fbaac2fe3da5645f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `136c1d0712abc2247bbcb092337ca4cf44e812d450e683b6c21d7904a2000f54` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `87043cbc1fd8e207247937b4ead52913ca988b149aa4624801e688dd5f906de7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `2256aa53c8766ecd838e23876008ccad5ac09c60b0d526e2033601924e035550` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `6b9dfd3920300b0f8ba55adbcf4d7c2290d49d516a2e60d87834ce815eb46eb3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `1c4915bb8008e389ec6e2912a519499b5ab021fb7f7af018d5ad99674c8490b0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `7c61b1215a90a7d3f58568ba82530f810a9eb57231196bb63e30c131e8b47797` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `101b2dc30cdd497521643c12bf35f3cba692b9b84b631800fc5f3cf0aa07a0fb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `3ee2ac860a505b77bc29f8511315064f8da230b35cea24a7fbc655ed5fde16de` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `f99a6f53dc999e15debc2b592b919a044e8d96d341a25f4c21f5263a39a3c746` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `f2e17f1a3947d9e247a25ba6e3e8717c69a9c0e1d46dcf42344f537913600b73` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `c76f64eedcdfe89898aac9221d67452eb155e3ca7228b2662fdb0e710a26954a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `735d815b83b5e33bc6ef060bc6168683e1f01cec3f067e5c21c69252e9e24dff` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `7e384480c828aaa297d48164fa693792b38b4cafcf0138f97090fd94bbe0aaf9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `f97c4aad4669cefc0b06e7e28c9e6964ef54926f62c964db3d81ff0bd82a2a6e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `ab050121a310a2fd598d88d3f84530184eff96e651ff077b2ed0021af5125e08` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `3c82346c668c6f9a1845b237d64c181e168fe26b576a779922408ac6b62b19e3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `e07f5188436717a7e4f8b4bda63df5fb4337c904b5c0e092004f023650cbef19` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `41ae3bff81f5a7204dbfafca5957fd82075cc07a9f99509050c6ebf7ac973fd3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `58d34b32f7277c632571c08c91c685382631559f00de3b2f0fedb1508b2aae6d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `cfb37c937d6d9138a26c89e88f4703ea45b9fdc73f636115286f19a980b3c06f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `5f70628118401cd361c5392204829b094f8bb650b605c7554bfb4b978a0a1144` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `56e296fd4d46a433a2e1340583037abafb2b032887a67d71ab7d11197d7b7df4` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch1.jpg` | `e143767b639705312cf460a737e442d5fccce49afc23fdb523bb9d16b29070b2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch139.jpg` | `d0ae84c29a667136972496cb2fc4356ff78c396380857917f61203ad4af5fd00` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra1.jpg` | `c540b9a51e2d5e640a34967c0d05dde13057c3ca2e1a70135efc1d062055a4d8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra2.jpg` | `d2c16d1883eede50876b42b24a8275b9ae51b8fc14f29e2fbd05ea731f6d78de` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra3.jpg` | `188a7d3d1ad5b607c97ec6d1c06e77dff882417b932af8ed6f02607eff77918b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/strip.png` | `df4343851dca58361e0b01b51da8b92fcf1e4488c91d77c85f63d0279623aedf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/strip.png` | `54dd870e5f6f7d73fd9ee43e07ed23fb6c07ef4adb07ada5d46a7da2da355c38` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/strip.png` | `7ce0612e59ff1f3700a160910d9dedae52cffae84d10657371265c44ad08c095` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/strip.png` | `afcbbc45ae1f449459b66d8055df6766ad5495881eb3aee512abad34cc1cfdc3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/strip.png` | `28d737caf7228ec1967f10b037e2e6315826175dccb1594d7dd456b63abcedc2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/strip.png` | `44f3f1aa461b3bdb44a8464dcf302ea796a63171f3dd3b92d0b120341ae6db09` |
