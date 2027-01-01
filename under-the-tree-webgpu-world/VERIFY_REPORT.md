# Under the Tree verification for v13

## Result

The final checks pass for all three changes on the v12 worktree at `8acf629` for PR 9.
The two builds match byte for byte. No gate required a threshold change.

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
| build:dev and build, twice | 0 × 4 | Three identical SHA-256 pairs |
| desktop-gpu / laptop / mobile | 0 / 0 / 0 | Timing table below |
| Chapter covers | 0 × 5 | One PNG each |
| Chapter views | 0 × 5 | Six PNGs each |
| test.mjs | 0 | Offline index.html, zero external requests |
| controls.mjs | 0 | Input, storage, URL overrides and recovery |
| hours.mjs | 0 | Five matching captures |
| terrain.mjs | 0 | Three mesh hashes and one signature |
| geo.mjs | 0 | All ordered foundations match |
| audit.mjs | 0 | Geometry, profiles, colours, labels and bundles |
| Pixel probes and source comparison | 0 × 4 | Offline captures and mesh comparison |
| STE, Hermes and Codex | 0 × 4 each | README, WorldSpec, VERIFY_REPORT and v13-report |

| Profile | Viewport | Seconds | Samples | Mean ms | p99 ms | Max ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-gpu | 2560x1440 | 60.0 | 3607 | 5.077 | 7.089 | 10.065 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3601 | 4.133 | 8.503 | 11.339 | 60.0 |
| mobile | 844x390 | 39.0 | 2343 | 4.032 | 9.476 | 12.056 | 60.0 |

The first laptop run had 3,603 samples in 60.0 s at 60.0 fps.
It averaged 4.225 ms with p99 of 7.759 ms. The 23.065 ms peak exceeded the audit limit of 22 ms.
The verifier exited 0. The first full audit exited 1. The table shows the separate laptop repeat and final audit.
See `verify_out/laptop-first/laptop.log`, `verify_out/laptop-first/verify_report.json` and `verify_out/audit-first.log`.
The repeat used the same profile, browser and limits.

ANGLE D3D11 used an NVIDIA GeForce RTX 3090. Laptop and mobile simulate viewport and quality settings on this GPU.
The benchmarks cover the Scene 1 tour. The other chapters use desktop captures.
The average limits are 11, 16.7 and 33.3 ms. The peak limits are 16.7, 22 and 50 ms.
All captures have zero page, console, WGSL and validation errors.
The source comparison shows no changes to `render()` or `frame()`. The changes add no allocations there.
The chapter checks retain RGB distance above 15 and luma separation of at least 7.

| Page | Bytes | Gzip bytes |
| --- | --- | --- |
| index.html | 103485 | 43756 |
| dev.html | 132953 | 51760 |
| readable.html | 131868 | 51344 |

| Chapter | Mean PNG RGB | Y′ | JPEG mean change from v12 |
| --- | --- | --- | --- |
| ch1 | 51.30 / 79.59 / 86.48 | 74.07 | -0.23 / -0.11 / -0.16 |
| ch139 | 83.38 / 87.77 / 52.92 | 84.32 | 0.15 / 0.35 / 0.12 |
| extra1 | 162.68 / 168.18 / 150.56 | 165.74 | 0.42 / 0.42 / 0.28 |
| extra2 | 47.83 / 33.69 / 36.32 | 36.89 | 0.22 / 0.05 / -0.11 |
| extra3 | 183.73 / 189.24 / 183.45 | 187.65 | -0.02 / 0.20 / 1.14 |

The terrain signature matches v12.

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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs`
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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/.tmp/handoff/v13-report.md`

## SHA-256

The manifest has 158 rows. It covers both guides, the pages, source, verifier, gallery, captures and probes.
It excludes the two reports and runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `e44d201c8e0bc61230b4a6dee1397be6a06f817fe27da1fdbe9c5e319be8da8f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `f18ccd6c11d2a75408eee56d412fcf701046afd075cac6660f2df8fc0ca89908` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `aeb91c6f47dc4a63274da7bfea49ebf98c8310dc8942bc0155d62f2eb30e803e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `52fdc20d648147f607d218e7caecbbf10390465e6fd206d0bc3b2c55eb7dac48` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `3bf7be77fcbef3ac6ad0b562fffb07ba365ce9d0810e48586be27e1f3be112da` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `b4b2c664ad408cefabb6d8693af8bf25645b5ead65fcb0204d497ed318f6a004` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `283073ae07afab7cea0f090e716013b57ca4ce22cc6973d275f56b174a528e0e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `7fa8248f0456617202dc38a4ebaba9ce71162e3fbf38d983a1f64fbd96b4c763` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `4fcab17f2cae4e8b4bbd16ef7f7a85f5c5cacb2bb0a398c59d441f956777fdc2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs` | `dd7076110ed29fb03034bc60816a90ce21675face86e881c1d9181b3a0749b61` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `3d17a16109ba4c763cf77f5369e6ee189d857461b3b32312075097eb2db06fc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `06ca3f7beee69980a608af21a523428190cc81155e701cc8c7eb6e977165d001` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `2f7ebf038c62cb04a9f8e0f0c26e13e1bbfa968c39c3b2e7103cf1b6a1163c8d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `8599a1d101e0a0d449ebe62227498d7af495eef30a0480170009a1af2f294304` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `db0595788d05f6588203bae5d7d584f749b2a8dddc2ace27aae0a2a465920c2b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `70ee6fff8cb2566274596a698fb891c6d97ae2889bbbffd6dc23db7c298e85c7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `aa832fcdba4ee2c482511c9d017092bba0a73d4ff06cd7ea7b592e31f8ce97cf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `d8fc40681aad700979049725ea0496106a69ff949ece006dbcd5667f8f85e2aa` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `7ae76fce5a28824de50ced6d00211c0cc82adf95eeee0cff9254c7cee9f406b0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `cf7c0dfa017fedb432816399459c8c50d0e32f48626fff34440e2202241d6168` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `056c6157862325debd1e069eef002897f595e623aa032562a815df1cc37c639f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `064ea9a5cb5b387d37554f58cb862e7964c8107a79f797570b5a0c682127eb42` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `83f3875309d26a1ce21670ecdf90af7e356a6509c081d7454a49ca2bead7adf6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_1.png` | `80791e787c5b74145bca69f127b6c90684ed5962b7e88df58deb460c1144e0ef` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_2.png` | `59383d912eb5e553769f7ab896acf078c83550680c8ae00ecb246ab23c174a01` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_3.png` | `d6a3571ad65f79601cae87f2fe50c2cec5718806c40cd39981cf2543acbfc3bb` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_4.png` | `02cb208c5a5b6ccd29e0271da004c396e5a235c566d65262488228b21e55041d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_5.png` | `6c39f4c1cb8e6b7729330cf34e93b6d228bbabfa8c1437806fbaed4fada5830b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_6.png` | `dbd5f384688387664f42d7c798657323a2c4ffec8331c5d623b2237c1021048a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_1.png` | `a2e76188672648daf3db86f25427eed4ad17cd8b387eae71c3366c5dbe0f9b28` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_2.png` | `de928719294fcc5c4b3fe544abddec28e366e737c8ab44dc6816dac0a70c4293` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_3.png` | `d8a93f5b4f55648dfc8ec04e4ddd9ee2bee4c86316c89a2b4b3ada4442c93855` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_4.png` | `56470b5d6ba5de2afead2e63f7fefe25501b581e02ecf03eb3fd90788addeea8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_5.png` | `d4a58a4405936163e359f859b9b9280fc310c6c0c6c5448b02a250e95c488184` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_6.png` | `7ea9469267c39a69c0df1cfc48196797c4ae85eea3dc6508f9714ceecc6f8ba4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `3c6871df891566d2526cad3da957fb9ca3c8056712f077b3e276b64fa88ae3d9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `7d53910d707860cc29ea2cc9cf0ff7466c483cb0e761b7c601831cff5e1962d4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `620343a81c7defa9f46afda2885130ec31f82aa544929c2ca54a191202d010f4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `19fa98135a464773fcb7ed8ce3233cb130b14fcc9b9e70c61587042dd450b0ac` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `6b22c9a8ccd1ae5a304caa4cfe797c81c93b8174ec9b360b854924e1ccff2621` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_1.png` | `1ebd98e17c09bd49218c4e00ff34be881630c129b3cef2137b94186ebc5f93cc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_2.png` | `71ba0b46ec80db864152a6af2fcfdeb595b02595ca50f2eb7cb9bdb90d2b2f79` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_3.png` | `ab2e5a69c37b742b772ffa547937ad47301ba8701a63200f8d989c6426a6bc8d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_4.png` | `8d46e943b558226c7c8861571273b916d50516b7cfed7f38ca5080d242cf1c88` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_5.png` | `2008f88c7116792046eb283c7fd11ca97ebdd6f4de863ecf39a867dd14d0a781` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_6.png` | `1ebe5aad89de4659f7f327d5b19cacbe62cb1a47531a8aaa68a8fe5f0f20f593` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `7d8bbf29dff376849f7d241bb64ee4c8e57d65d5e118f366aa4985d8f533b1c2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `8046be07570cddde7e0b842239d093ef15e13bbc8d1636980c304780bc1e77b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `fe172f222176dfaeff47c6b241efeea79780f05f616f19e6e1da7a2da0108ff4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `7788b93775df44ea655979a46a4d3877a336c698acb21447c439a8c629008622` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `2bee34c113e872097f6628d38181ab8bffb4f7a4e7c1d78f8d51d7d7b073c156` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `3d1ba64a74ba8fe23a2c2c97d26e944216dc7cad3b05cd00f967bc47289afb5e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `5bcf10368cae9a91ebd9192bb2cc6b5dc2598d99629e7a9bfaffcdbca82c2602` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `453588fafe68a40f33f747984f747eef052a6463a7342dc708ca716157f93859` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `8d9d11aeece569c268282089df37d4c188403ec5a26d3a430c2e4c082a53be62` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `a29b88e9aee70b0de10664625f5c8cab1911bb0a76aea2f26d40bb67c1e1d58b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `eeae94e55a619025129d1f1978f24b3536cf7ec7118ddabf1362becdbd9a72de` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `2aa964a80178f2a2d4f4dc5086820f6f2eeaa1e844a87dd673c8e65c2000f6cd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `660a37d750ac1c23213f20d074a1c18aa2bd3052ecfa41672733ac4adf12ba45` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `b5b08caba9863c62e5a24ea24a9aa4592cd980ba87445b0a407870ac8643dca3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `8468e20a9831f349acde8a7e7c812faea099069890140e5bf5465043d2dc8c6e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `91b99cf552b50163384c694814ac8dccee38b3bf7844c044613ee440e22c0413` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `857b938c316ef3503765f8ce0a3d206d063d8b4a681e71a75727322d7e9fef85` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `58013cc64e5380e9e60dfe3af9138ffefbc0984669b80bf0365468a9319fd2af` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `626edf84fefbdb7d264c3d7039fbd8792644cc7045dd08294feb8138c1895cf9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `1fe1bf6e8ff42dcc0aef2f7e4e48eb263a636ab9094b88e5e044571cc4296006` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `d8745cab314392d9e97dc1fd3de134e84628c2be2194c889af32d3ec693205c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `8cbf9eed95490bdb56cfdf67c9744e84a3b2d3dcdef20d22e218a224e820a5d9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `b095c61d8c7ca969d5508408dcb8e4f759fb5562822184135e8ee4bb0b30c003` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `707035ccac21bd34a32a56311d0bb3e8685352a778acee13db64ac1eca427a18` |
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
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch1.jpg` | `aac8f77c06943cbc3c574b58ddbdab6d1c21d7e2dcbd1e9ab1ee06c523fe331b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/ch139.jpg` | `0266d823af552bc50091ab8fd46141e369158f9655ca3aa60dce487b1bd19e8f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra1.jpg` | `5bf0fcc77c4ab679f906d3c6c9ea1b1d697da7ea36a278944ea1a7df7f9083cf` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra2.jpg` | `c8eed5840e1f14c8e2fb6533409ae280f21514bc514c675d74883e84730de171` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/matching/extra3.jpg` | `ca86e23e1e861044a61b57459634b27c34f68012b1865c391a80890cf5aefc4d` |
