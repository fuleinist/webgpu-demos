# Under the Tree verification for Round 1

## Result

The Round 1 checks pass on branch `feat/under-the-tree-scene1-canal-shiganshina` after Scene 1 car removal and hero-frame UV fixes.
Scene 1 builds 12 houses, 2 windmills and 0 cars. Extra 1 keeps 3 cars and Extra 2 keeps 2 launcher vehicles.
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
| extra1 | 8935 | 38.14,-860.79 | -1465.71,1533.67,-1294.24,-189.47 | 3313626 | 177.46 | 20.36 | 0,0,0,0 | d04e505c2f86 |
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
| desktop-gpu | 2560x1440 | 60.0 | 3606 | 5.178 | 7.365 | 10.489 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3605 | 4.315 | 8.596 | 14.507 | 60.0 |
| mobile | 844x390 | 39.0 | 2342 | 4.043 | 6.047 | 11.025 | 60.0 |

All three profiles passed on the first run with zero peak misses.

ANGLE D3D11 used an NVIDIA GeForce RTX 3090. Laptop and mobile simulate viewport and quality settings on this GPU.
The benchmarks cover the Scene 1 tour. The other chapters use desktop captures.
The average limits are 11, 16.7 and 33.3 ms. The peak limits are 16.7, 22 and 50 ms.
All captures have zero page, console, WGSL and validation errors.
The source comparison shows no changes to `render()` or `frame()`. The changes add no allocations there.
The chapter checks retain RGB distance above 15 and luma separation of at least 7.

| Page | Bytes | Gzip bytes |
| --- | --- | --- |
| index.html | 105784 | 44494 |
| dev.html | 135402 | 52516 |
| readable.html | 134317 | 52100 |

| Chapter | Mean PNG RGB | Y′ | JPEG mean change from v13 |
| --- | --- | --- | --- |
| ch1 | 51.06 / 79.29 / 86.20 | 73.78 | -0.25 / -0.30 / -0.29 |
| ch139 | 83.29 / 87.70 / 52.83 | 84.25 | -0.10 / -0.07 / -0.09 |
| extra1 | 162.62 / 168.05 / 150.29 | 165.61 | -0.06 / -0.13 / -0.28 |
| extra2 | 48.37 / 33.95 / 36.24 | 37.18 | +0.53 / +0.26 / -0.07 |
| extra3 | 182.87 / 188.32 / 182.64 | 186.75 | -0.85 / -0.92 / -0.81 |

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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs`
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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/.tmp/q10-loop/round-01.md`

## SHA-256

The manifest has 158 rows. It covers both guides, the pages, source, verifier, gallery, captures and probes.
It excludes the two reports and runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `34638ca0b0a5be44e31a08a2fd7a1b6c1e1c224427a8fe04f1cd70a85a4cac2a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `3666780f5462c2cac44270c185cf5af6f1222d3ad15c3c6d7332a3d3dd5bffb5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `28b8caf9adcffc6a23654c9e5a52889548286cb04ef1b51ecbb17dbcf168f2bb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `9bb6a530caf93f5ddb01672f61a581be5a9ecadc47a7ee8f5fa11d8ab1469e3c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `42a76d7e94bcd28020b4af489d3722c898cc0f4f4e17881eb2aa019c9631e182` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `51756e33132e2ff82be46be7739966cdeaaec59b13543270fdf71205ae8f238e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `fb43876f6911ddac3754584ccca064f1907a3f755c75ff35b11e8cd68acb3184` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs` | `dd7076110ed29fb03034bc60816a90ce21675face86e881c1d9181b3a0749b61` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `3d17a16109ba4c763cf77f5369e6ee189d857461b3b32312075097eb2db06fc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `70a2b086e07ffd6e1c7004ee5cfdf10a723919a45168571c53806fda66e3de84` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `e7c327e103f1d40c4825ca0e44bc72904b89700eb72f20cf47256f34b1b6b8be` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `b8db59a6e9c5a2c344beafbaee6799b8314899b427393eedf6b5bcd70adeb82e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `d366a10dfd055f21f6f3ca0723bbfd06139764ce9ab8b5b3172263c59f30ff4c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `87cdda5dd6af1fb022b61a913e64c87d74bdbdfe87de7141b850d66f4ffe57a7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `459763c73c2fe8cfaa37f0a9d5f4c7479086c83e1c8444111ab36f259d3ae3e3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `3f23b691a2fa4a1f929a4c03382cf6c8ce7b768cb034851d367d3d428432194a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `c45f8b79cdf811dfa0970b06d8539aee7e40e8860e91807c05e65798569c1aaa` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `945eb34d0e22650b3fc3607713973c15bd1f05cb4a209224a785727e3906bf81` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `da34b80e4fe9f7f725aebcffd66a28f55d24db2f99ae81071fa34605f9841903` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `54be149ad339a744b025eb041f8849a387e2c2ef0d5c713ccdabf0c28956ea1d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `c5ce79e54a2067624efef0c8c871636e30e5fd4748c7503c0fd7a7ec68a8162e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_1.png` | `72f724b0537bdede7f7b25d89b5964663760f1daf2b681db6b667b9d50d22b69` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_2.png` | `8eb0894d51148d5ea2c36ba50d68bfb1a3092d59283d224c71f9e2a7b597bb0b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_3.png` | `48009499b99dba5269699ed8587c8be2e42fa4a5ef8cd386190d2bdd2ee8c45d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_4.png` | `eae45c797e97c65afcfb0e947284bcf76f97113a7d5a4d4e6cf2faca544e5531` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_5.png` | `292fa06afe6f6d91352e4cc5bd428a76f5be207afc53cad57db11d7a1f4171ad` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_6.png` | `0cda63a61a0361cd0de3a095542eee13b6019e4020ae70f5d450ea3c9dd148b2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_1.png` | `f5c16709ebb67a768ce1348d0aaf157b38705593f1e923583f52740498c9793e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_2.png` | `78d6e0f62ba228bc720b13fc003dc46d33ea8c60bca58aaef6b44e550dc0e799` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_3.png` | `3788fd8ae0550337502a35efcbe751094a206de144b6c7659da54a4cb975dab9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_4.png` | `204b377e1b05acb5568ba762afb382483643ee1247cfb86a502e6cee51c7b8f8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_5.png` | `ae770c13ea20d0cabd9afd68a6925e91e4b12ff3078d88a0166b9ff15010653e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_6.png` | `4362db8c5d2eba19110d1b9b674f839add39c6d51891801c13f74bea96d689d7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `05357f1d0bf2ed98a91f8d4cce39497996be99480bb2514790c38bad608a1e71` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `4e869d0ac156373f6bcfbee468aaeee2791df6e49bd373dfa26e1dcfc55e7c80` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `7dd911a031f72a460980f7aefbf0b0090531cb5ce4f9ca1f2b54b6245c6243cd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `9655471c6c680bb1078cbf1dbe91b4bf16a5d1ede5ea16d518ec1ed46455d5f1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `5720e69a5909186d566952786c90b16a1aa26aa2b80ec5df42fe72991ad4be0f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_1.png` | `bdb8e7571905af0d67e59d43b4dbed18730406ebb1499adccdf30760fa6c6641` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_2.png` | `67eb754dfc6633680ceea2ebd5efacf3e5445d4ea3c92072cd064b2130308084` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_3.png` | `ac49f73950e6ada7440f278a2f99654a1049d0bd48cd08033050920d12d8977f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_4.png` | `86d0f91a53db68c7d690eb289f6c93bbc90b4621a2f6489b3949eaa655785831` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_5.png` | `796201492c42d032858feb193f7fbd965d7e0fe1b81e8d609e75fc72fbcdd008` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_6.png` | `6999482abb44a501b243d05ced3b43d179179642923d5b195b1c83952f847854` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `003fb54998d350daa284cb1c7af47e1000749c961b0611e9366217eeb1791051` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `73f38cec0128900bf0d121e888ffde68fcf599f39957c2143138a048c8582718` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `b193daa12f2e6ffb8bd73409bcaeb6b915d074745c60c80ed6e48abb749951c0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `d800f947adfb4d25c32688922e5a9ab6c08b90bb87ea29a0d6458d535d3d0e16` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `dfc8993abd829e12f1dfe37b992357d4c6ca34fb550f12a7dacc6f0fe48cd969` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `225528c545b74ac22e586df5c45d79dee349be7df60dff8d93a7033ffd148fd1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `2609a3c9cc8bde7fe7d3e8378f51719bbdd3e933b470c562a49ad33e258073ce` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `a8d285b7b8a22c1cb304987bb82410f3b270795e539a0bb4ea4dfe0ba3e3eb38` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `1609ea4c9695c8c73ba330ed8802664a663647ca370c2e041ad3bb1bfa7993af` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `a2e5f33721995a8960666eec6555c0a465ec48ed3bc49b70fbd2ba39f4a27295` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `43453a960d9822cd14bf2f4db4cb8f8552548aeb2031688410e263e3230a1c0a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `848db9298dce075ea5731bc58d3e95d4fc243e367bc7ac00b74b0da47920d4a1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `7672a0764d107536da958ff972b4a8c1ec2c6cfd76f8db2efeb1322a7fd86a2b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `0aefa23e426deb15481943fac3cb3bcfe52d95b4ab532b46ba2fdd228bfd604a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `5583ecec79a8ab7aec215b7ce8c5be09198193aa768742fc052e5aba346886d8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `4dea759dcf6d05b3e1e96978ab322dbf7e203b4e19f6a5186bcf7f859872abc3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `4e805179303dda8a531368e01ea6238d6b5b3b1c95f5fc407ab559b4412928e0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `a0b57952e156756f783133c85899ff6c2234f055b5787e09eced72c7af0ea6bc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `d7aca568a70975ab0e5a41f1eee839c6f4c63a8a55ad2c1a429e9184b756d1bf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `db42f499594b7f969da26d71d8709726519b7d2c6dbb7be2b880c9e412a2fd94` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `ac4ce848f9e2ef98aaa557cb0d30f473caadb208dd96e44926e84e0e29ab9316` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `e07f7ee2a2fc3ebb5d88bb7e1e7a1355b31e381aeaf63865fe302da12c919c5f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `347d7dc0eb41e0c83b38f06e9e59fbdd19f01851a761b3b38e921ab5f8a4624d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `341b5f5ed01b05a88d330323c07d590dd4d179b819444a9481f60e771205f78f` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch1.jpg` | `c557123ffd0f0c6c1d9537ef6e3ff5222720c82c24a3020878afd6bfea4c3428` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch139.jpg` | `14749965c16ca081cd8584f1dba3dc03e49a02d751ba3186261b6c2dfe1cccb6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra1.jpg` | `a1db2ee799648312b902089a99f1c56abc7dd3fe8a9e8d2ed59605e8de2ddb49` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra2.jpg` | `5680b9399f8adbe6255162e6a2619bb8e6b4647bdc79d5faab74f6e81f34da85` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra3.jpg` | `de2dc1e0e41d100977ac6a94895c7ea34477aeb239bbc979cc6f93831f54f8f1` |
