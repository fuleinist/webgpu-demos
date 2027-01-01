# Under the Tree verification for Round 3

## Result

The Round 3 checks pass on branch `feat/under-the-tree-scene1-canal-shiganshina` after the 30-view UV and material pass and eight fixes.
Scene 1 keeps 12 houses, 2 windmills and 0 cars. Extra 1 keeps 3 cars and Extra 2 keeps 2 launcher vehicles.
All gates pass on the first run with zero peak misses. No gate required a threshold change.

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
No camera needed a change in `ch1`, `ch139`, `extra1`, `extra2` or `extra3`.
All 30 views retain distinct labels. The builder checks 600 samples per tour.
The first chapter retains Wall Meadow, Flower Slope, Outer Gate, Trost Overlook, Valley Aerial and Canal Arches.

## Scene 4

`source/src/shaders.js` lines 693–761 contain the aircraft shader.
Lines 708–714 give parts 0, 1, 2, 3 and 14 a black finish.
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
| STE lint | 0 × 3 | README, WorldSpec and VERIFY_REPORT |

| Profile | Viewport | Seconds | Samples | Mean ms | p99 ms | Max ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-gpu | 2560x1440 | 60.0 | 3614 | 5.012 | 7.633 | 11.565 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3603 | 4.060 | 7.713 | 9.407 | 60.0 |
| mobile | 844x390 | 39.1 | 2344 | 4.417 | 6.170 | 7.844 | 60.0 |

All three profiles passed on the first run with zero peak misses.

ANGLE D3D11 used an NVIDIA GeForce RTX 3090. Laptop and mobile simulate viewport and quality settings on this GPU.
The benchmarks cover the Scene 1 tour. The other chapters use desktop captures.
The average limits are 11, 16.7 and 33.3 ms. The peak limits are 16.7, 22 and 50 ms.
All captures have zero page, console, WGSL and validation errors.
The source comparison shows no changes to `render()` or `frame()`. The changes add no allocations there.
The chapter checks retain RGB distance above 15 and luma separation of at least 7.

| Page | Bytes | Gzip bytes |
| --- | --- | --- |
| index.html | 109695 | 45935 |
| dev.html | 140181 | 54147 |
| readable.html | 139096 | 53731 |

| Chapter | Mean PNG RGB | Y′ | JPEG mean change from v13 |
| --- | --- | --- | --- |
| ch1 | 51.17 / 79.37 / 86.26 | 73.87 | -0.14 / -0.22 / -0.23 |
| ch139 | 83.37 / 87.78 / 52.87 | 84.32 | -0.02 / +0.01 / -0.04 |
| extra1 | 162.76 / 168.19 / 150.40 | 165.75 | +0.08 / +0.01 / -0.16 |
| extra2 | 47.99 / 33.94 / 36.94 | 37.14 | +0.16 / +0.25 / +0.63 |
| extra3 | 182.88 / 188.34 / 182.66 | 186.77 | -0.84 / -0.90 / -0.80 |

The terrain signature matches v13.

`911d36878be88d7aa620bea0c45c0277285782dc4a04087f2686bba68bd96d66`

The mesh prefixes are `terrain=77a5a6bc99ff`, `valley=0564abae50c8` and `farHills=4bd044fd0e98`.

## Assumptions and limits

The 360 m value retains the locked foothill mask and gate reach. The wall uses a separate 240 m radius.
The drive length measures the horizontal plan. The ground comparison uses visible pavement at the boundary.
The shoulder chips use shader detail. The camera probes run in temporary copies of the development page.
The laptop peak can vary between runs. No other issues remain.
No terrain work needs deferral.
No staging or commit occurred.

## Evidence

The captures use `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out`.
Each profile log uses `verify_out/<profile>/<profile>.log`.
The other logs use `verify_out/<gate>.log`, `verify_out/probes.log`, `verify_out/ground13.log`, `verify_out/sectors13.log` and `verify_out/parity13.log`.
The STE logs use `verify_out/ste-<tool>-<file>.log`.
The gallery contains 11 images at 1600 × 900 and a 4800 × 450 strip of six tour frames.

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

- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js`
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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/.tmp/q10-loop/round-03.md`

## SHA-256

The manifest has 158 rows. It covers both guides, the pages, source, verifier, gallery, captures and probes.
It excludes the two reports and runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `ba36313895926badf7d61ea7d1f386863d6f9a9832cdf8a95711bb783f6f8eb8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `a1d6f3a617277ce56fcfdaf2678df06db1e3f33c4adda263a0559d6d44f9f609` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `04494fbe36c18bc611edf6881f22ae799b6e9f85256a0ea1c7b2e8583e5ed939` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `3c5aa31e38dc5df47798152a8c478d4927716cee44f76a3512d265f09fae10ed` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `9f8d510172d444474f911326f4e9c6b5e3d93a9f2adaff0082ca9d4b47475e5e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `f1e234aa6c0868f2626a2e96af14aa02124cb865efdbc97fd87fb14a0fe7c164` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `283073ae07afab7cea0f090e716013b57ca4ce22cc6973d275f56b174a528e0e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `ec7e83707612700be1b4659cb34aa53e9f5752a52a8a99460db3b11f717cc873` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `06a99d397d1488acdfcf3b980c3609df46abc604fe9343ac7d396ff344e81567` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs` | `dd7076110ed29fb03034bc60816a90ce21675face86e881c1d9181b3a0749b61` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `3d17a16109ba4c763cf77f5369e6ee189d857461b3b32312075097eb2db06fc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `e163205af9c7766f3aa6a7530998729857a979f52ba5fbbe6e7659d71fc704a0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `4bd00b9bd2550ede119c7a71a196abe0ffeef820d408913660a4e7fddf8fe1a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `e1f1f0740be2f6ada2112458f6ead2387677adc6246ba72b20930c3db28c928a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `34d90970e578add5a61db6541d3927d0d11609dec5b15d7c00e430d40ba83461` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `1d82cea201bedf9f3847ed91a62b8f80a1d3d7910340d0abe54d344da934de12` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `5761edbd7a36080583b5d63f79c24d3e515e1b06eb13eb1f3e304302b99e9193` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `2db2d50516bb4c2bf6f56a3eeefb9b5d9c14f9ea8d90600a3ade90cb38f0e258` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `3c227998cba0cae3819edb3e6dd3f058caaa2b494c9a63d403d160ff59d553dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `62c5e86b61c9adedfa9aff534a5a6c4d1f0eefe6615a30311efd5aefaaee216e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `7233b6586abbd8f1e1e05d8b4a298fa85b7fa89501ce2da5a4ddedb97cec13e7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `f7ead12f47df1ba1a32b6b65d00a6e08d1cfdbd4a15c1b020bdeee361be08764` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `15ce97361ef2f6f5c54f4ccb76a5e67c2f1ce8d966137b9ed751cf0587a16582` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_1.png` | `09f56320950514868e6ceac016438efc18b685f4dd0b11dec848ec901fe6a93e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_2.png` | `63810ba6355492e81a33344b7fc1d10e779c1517e48543a13af05040ef87e4ef` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_3.png` | `4e0c46401e2e9d923f210348d5ad1306d495c3f01dc5ad7e8e6e8b7a4f581b1a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_4.png` | `7f83a4041af1f3f0645798c1d2b805c34edcc368fb6ea24a1d9bc682d9499715` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_5.png` | `f63c0bc63a75c9f092cc4157361224aa4eb2cc3e65c8e93eb303048df167dae8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_6.png` | `12546356fc5ce5f8c98d5ca752b298e63cdadbf8212ec9cee07e3361111b87da` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_1.png` | `6951f7273d41da1ec863e07c899e09c5aa62380c1b09af4d079c5c8a8821a33c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_2.png` | `69f4392223cd21858de95a34c2147a341c88e4bf42f1fd8b6c99139cc94ec973` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_3.png` | `076b28495712f93d46cba6b708a82fda67bebc030177a25d39b712e3483bcabb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_4.png` | `144f6c0808a512c027a6c15c685f0892c0d619f527e368665980a30bf47d61d7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_5.png` | `31016546f86c014a96a40ce28eebd843676dd3580c270f7e8f8db457c1b78f56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_6.png` | `7ed5f1a8f735ab0ea2a2c1e513ef83eb5bee6e7a71adaaa0daab50053b499842` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `b0de6c5c8140494efabcff938fae22b9ddf523cbfa84258d5a1ebf1cba89a6c0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `c25fee8ca328139b026d23ddde51c1025cdb4bf702b3e901bf31c0604780852d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `46f5f3b6ddf16a1d15318ecdc183d1db57ad0fa2623aacce1393f4ed3d144d74` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `135a32e7282a5379029f8fb24bd073c851ff376c44d9cab586f8d63ec9928dd1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `2a66d0783cdb3cb5b64138e6b83e9b06eb48b6ee69c094de55f5a5a2a68fa31e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_1.png` | `f852122e6758df26e2570f440596a7cef9c69522b3800b383ec999f32aff7a79` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_2.png` | `e9936310e166c9aec9a7aec759029d2b9faacfa122486c5230d59133a9184b29` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_3.png` | `14eece92def70fcc84ac0c19c7fcdf8d35e41cd20c71f40330af98d3c58f208d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_4.png` | `6c972dafb03a3ef0575c18d00fc6cabe3aad66e839235801569570a6b7dbdc24` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_5.png` | `4029db668372ea04c4a427e0958efff4ecaf5621755aea84c42a21661f54005d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_6.png` | `09355e78067815b925274f6acee020b90874faa74bf174868032fbb0e5755be1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `aa41ad27953f2fb16bf25e2f64ca0af0f9aabba3ffd0ae9a740499bdb9b55c8d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `1b8bbe220adf76bf671eb1f1f7643221c1e9de510f4be3dd0ded8f984e8953d1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `a1d022752dc3f848985bc31b4183a9b51156338f5c9718774328fbf1a1112ed7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `4875a9463a591a5f8c75e719f4a125267a905f559b9becdf19f502aa47bb0701` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `d84c7622bc39554aadf0ab61549a6430ab95629199d8747645fafd4c3670127a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `9acc7c3d3253d241181cafb171d9cadee73da5f35c5c25b5a8a575ae7ab9c200` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `137df06f5ae7c27e3eb8725eb9648adcc5597a81f54fca88cc1f914b35c851f0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `a554276edbddf5ce3e7d66c0a80fbfdcd1e711ff3df9cc7eb26099c62c366272` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `76f8b94a47c1d7a2d2b7c0203fdfb6d30972f35436e885f0b8838f9887dbd801` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `795216ebdf9bed061d506888919c9da99ba6c5c2a87a67886c9a3255fc1991c5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `e8d10c722d4c79d08a12a1d06bb982dd8189425dc6d50249ee0fba6d29f08695` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `64d01cc3cc343fd9c84d63e32dabeeef6e21f407fe01691d5a5616dcdc2dbdf8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `4ee42186787bd8b4003b07a80d2e09e6e2dd16214751f5743bff06668adc282f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `71273481a6a937236f33523fd66f6df886da4fe475afffd65d8e9531c58190f6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `253c8eee38bdb09084dd7328b60b8550fbc29231b9fcef793744d3fdf29a62a8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `47cfb57bfbac3277c4fd392ef459bc64c17d383b97b7ada698aac07f1e94c51b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `55e58dd34515a0fd7d30619ca2e7f775d2a2c4ffeeac0b7f1161547822fcda8e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `f652b6573b9455bd0847ef5382b1e5cf5021e4e39eb64857a778df1f25eb41f3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `5e069990833446cc0626d794358d41e08a723a49bf84ea9710ade2d83cb83e4c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `920a24ead27889f42cf51018dabd2ffc20b9aa1f08d088a30aa85df0c596fc75` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `cfc128660129c6ef5cf0d1338a666e1bcdc13baeca90ddb5b4348d514fbf7322` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `33dfd41e44a94c3d1f838d7a525b3a70d85d827d6fa0df60e7a671c1a3fa9ca1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `06f42758358a5f9bbcb4390e7635a1d5f3241d762b76dc0e9d516bc526a1b766` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `7e8dea766a5b670e36acfdd878ab4e7230d7ec1b494c943b7fd44aad9e044fd8` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch1.jpg` | `f73b04ae19cdbdc244b2f74f07c243c9a6515815fe7406ba96d502a5b0ff3c28` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch139.jpg` | `32557a39dc23ab7334fe8d567605534235cae9eb63dc7123f3c0c290b3a5fce2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra1.jpg` | `577ebfc95ed73aca9558690bdd5036b55cec0058f68c58494114680f85b8273a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra2.jpg` | `e0c4114bb175bc5b59348d5ea8b484617513174d7442ca37acd50f137ad5dcd9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra3.jpg` | `d77a8e73537f39d451970d6120557ebbe33cd527507e5498a3ca30b6d174e411` |
