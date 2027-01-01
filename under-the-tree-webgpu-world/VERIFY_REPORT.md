# Under the Tree verification for v12

## Result

The v11 baseline at `545f5b6` used a separate disc of radius 470 m for the later chapters.
The first geography check exited 1 at the centre of `ch139`. All four later cities missed the reference centre by more than 130 m.
All five chapters now share 1,555 district lots and 8,010 inner lots. Each foundation matches Scene 1 exactly.
The shared centre of the lots is XZ (37.74, −830.94). The nearest vertex of the city lies 177.13 m from the tree.

## Geography

| Chapter | Hill X,Z,Y | Tree X,Z (extra3 giant) | Lots | Centroid X,Z | minX,maxX,minZ,maxZ | Box m² | Gap m | Props radius | Rose,district,gates,band | Offset X,Z | Signature |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ch1 | 0,0,22 | 0,0 | 9565 | 37.74,-830.94 | -1465.93,1533.89,-1294.46,-191.05 | 3310029 | 177.13 | n/a | 295,63,2,1 | 0,0 | dd442db100e0 |
| ch139 | 0,0,22 | 0,0 | 9565 | 37.74,-830.94 | -1465.93,1533.89,-1294.46,-191.05 | 3310029 | 177.13 | 129.74 | 0,0,0,0 | 0,0 | d04e505c2f86 |
| extra1 | 0,0,22 | 0,0 | 9565 | 37.74,-830.94 | -1465.71,1533.67,-1294.24,-189.47 | 3313626 | 177.13 | 20.36 | 0,0,0,0 | 0,0 | d04e505c2f86 |
| extra2 | 0,0,22 | 0,0 | 9565 | 37.74,-830.94 | -1466.68,1535.01,-1294.04,-191.33 | 3309977 | 177.13 | 69.89 | 0,0,0,0 | 0,0 | d04e505c2f86 |
| extra3 | 0,0,22 | 0,0 | 9565 | 37.74,-830.94 | -1470.99,1538.9,-1299.26,-189.91 | 3339034 | 177.13 | 114.50 | 0,0,0,0 | 0,0 | d04e505c2f86 |

The first row gives the reference. The hill column gives X, Z and height in that order. Coordinates and gaps use metres. The tree column measures the active tree, including the giant in `extra3`.
The geography check measures the centre of the summit plateau. The tree check uses the collar at ground height.
The box includes all vertices in the building blocks. The area equals its width times its depth.
The gap includes the streets, keep and building blocks. It excludes the walls, canal, exterior hamlet and hill props.
The wall columns count full Rose panels, full district panels, gate openings and the continuous Maria band.
The last column hashes these counts and the centroid offsets with SHA-256. It shows the first 12 digits.
Only Scene 1 draws the rampart. The other chapters omit both walls, both gates, the guardhouse, the walk and the band.

### Changes since v11

| Chapter | Lots before → after | Mean XZ before → after | X and Z limits before | Gap before → after (m) |
| --- | --- | --- | --- | --- |
| ch1 | 9565 → 9565 | 37.74,-830.94 → 37.74,-830.94 | -1465.93,1533.89,-1294.46,-191.05 | 177.13 → 177.13 |
| ch139 | 3656 → 9565 | -1.57,-700.55 → 37.74,-830.94 | -466.02,466.27,-1164.14,-234.89 | 220.00 → 177.13 |
| extra1 | 3218 → 9565 | 0.7,-700.79 → 37.74,-830.94 | -464.75,465.2,-1164.18,-234.92 | 220.00 → 177.13 |
| extra2 | 3198 → 9565 | 0.57,-700.91 → 37.74,-830.94 | -465.19,465,-1163.98,-235.19 | 220.00 → 177.13 |
| extra3 | 3166 → 9565 | 2.03,-700.14 → 37.74,-830.94 | -465.81,466.09,-1165.63,-236.62 | 220.00 → 177.13 |

The measurements count foundations once. The old audit counted some upper sections twice and missed some narrow ruins.
The reference grid extends farther along X than the estimate of ±1,300 m. The implementation follows the measured blocks.
The old giant collar stood at Z = 0.16 m. Its centre now coincides with the summit.
The hill props stay inside a radius of 129.74 m. Their radial separation from the city exceeds 47 m.

### City plan

All chapters use the 360 m semicircle at (34, −536) and the 760 m strip behind it.
Two diagonal avenues and the 119 m ring road surround the plaza at (66, −376).
Only `ch1` cuts a channel at X = −96 m. The later chapters leave the corridor dry and free of houses.
This choice keeps the banks and four crossing sites clear without a second canal or a change to the terrain.
Low cameras skip blocks behind the wall only in `ch1`.

| Chapter | Buildings and landmarks |
| --- | --- |
| ch1 | Gables, intact keep, walls, gates, canal and four bridges |
| ch139 | Tiled roofs, chimneys, spires and a keep in the late haze |
| extra1 | Stone buildings of five to seven storeys, turrets, keep, memorial, fence, benches and cars |
| extra2 | Leaning towers, broken keep, searchlights, fires and aircraft that target the new roofs |
| extra3 | Mossy ruins, collapsed keep, conifers and a 168 m tree |

## Views and tours

| Chapter | View | Eye XYZ before → after | Target XYZ before → after |
| --- | --- | --- | --- |
| ch139 | Town Crest | Unchanged | 0, 32, -680 → 66, 22, -376 |
| ch139 | Market Roofs | 95, 72, -320 → 116, 83, -312 | -30, 36, -720 → -96, 12, -482 |
| ch139 | Basin Aerial | 175, 185, 110 → 98, 425, 166 | 0, 30, -520 → 34, 8, -435 |
| extra1 | Stone Streets | Unchanged | 0, 34, -700 → 66, 19, -376 |
| extra1 | City Aerial | 170, 180, 110 → 128, 425, 165 | 0, 32, -500 → 34, 10, -436 |
| extra1 | Spire Overlook | Unchanged | -20, 34, -500 → 66, 36, -376 |
| extra2 | Burning City | Unchanged | -10, 36, -700 → 66, 24, -376 |
| extra2 | Fire Aerial | 175, 185, 115 → 98, 425, 166 | 0, 34, -510 → 34, 16, -427 |
| extra3 | Lost Streets | Unchanged | 0, 28, -700 → 66, 9, -376 |
| extra3 | Ruin Aerial | 212, 303, 60 → 150, 425, 150 | 0, 58, -100 → 34, 6, -428 |

All 30 labels remain distinct. The first view retains the hill and tree in each chapter.
Each later tour reaches its aerial view at 40 seconds. The camera rises to 425 m.
The height limit for free movement increased from 400 to 450 m to prevent a drop after selection.
Monotone height interpolation prevents undershoot near the roofs. X and Z retain Catmull–Rom interpolation in the later chapters.
The builder checks 600 samples per tour. The geography check also tests the later paths against roofs and turrets.
Scene 1 retains its six camera rows. A comparison with v11 found identical eye and target values at all 600 samples.
The captures cover all 24 later views. The aerials show the projecting district and the grid behind it.
The final tour clears the giant tree by at least 3.86 m. The minimum distance from the bird orbits is 2.89 m.

## Terrain

The renderer draws the same three mesh handles in each chapter.
The mountain ring starts at 2,200.00 m from (0, −700). The highest vertex reaches 311.43 m.
The signature matches v11.

`911d36878be88d7aa620bea0c45c0277285782dc4a04087f2686bba68bd96d66`

| Mesh | SHA-256 prefix |
| --- | --- |
| terrain | `77a5a6bc99ff` |
| valley | `0564abae50c8` |
| farHills | `4bd044fd0e98` |

## Verification

| Check | Exit | Evidence or limit |
| --- | --- | --- |
| build:dev, build, second build | 0 / 0 / 0 | Three identical SHA-256 pairs |
| desktop-gpu | 0 | 11 ms mean and 16.7 ms peak |
| laptop | 0 | 16.7 ms mean and 22 ms peak |
| mobile | 0 | 33.3 ms mean and 30 fps minimum |
| Five heroes | 0 × 5 | verify_out/chapters/ |
| Six views per later chapter | 0 × 4 | verify_out/views/ |
| test.mjs | 0 | Offline index.html |
| controls.mjs | 0 | Input, storage, recovery and URL overrides |
| hours.mjs | 0 | Five matching captures |
| terrain.mjs | 0 | Three shared meshes |
| geo.mjs | 0 | All foundations match |
| audit.mjs | 0 | Geometry, colours, profiles and offline bundles |
| STE, both scripts | 0 × 4 each | README.md, WorldSpec.md, VERIFY_REPORT.md and round-01.md |

| Profile | Viewport | Seconds | Samples | Mean ms | p99 ms | Peak ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| desktop-gpu | 2560x1440 | 60.0 | 3603 | 4.793 | 9.447 | 10.945 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3615 | 4.202 | 7.944 | 10.778 | 60.0 |
| mobile | 844x390 | 39.3 | 2356 | 4.291 | 5.715 | 7.666 | 60.0 |

The verifier used ANGLE D3D11 on an NVIDIA GeForce RTX 3090. The laptop and mobile profiles simulate viewport and quality settings.
The three benchmarks cover the Scene 1 tour. The other chapters use desktop captures without benchmarks.
The verifier recorded zero page, console, validation and WGSL errors. The offline test recorded zero network requests.
The changes add no allocation to `render()` or `frame()`. This check used source review.

| Page | Bytes | Gzip bytes |
| --- | --- | --- |
| index.html | 103111 | 43630 |
| dev.html | 132025 | 51385 |
| readable.html | 130940 | 50970 |

### Hero frames

| Chapter | Mean RGB, PNG | Luma | Mean RGB change, JPEG |
| --- | --- | --- | --- |
| ch1 | 51.5448 / 79.6950 / 86.6414 | 74.21 | -0.0114 / -0.0075 / -0.0152 |
| ch139 | 83.2333 / 87.4156 / 52.8021 | 84.03 | 0.4593 / -0.5220 / -0.8585 |
| extra1 | 162.2565 / 167.7669 / 150.2833 | 165.33 | -0.7346 / -0.8298 / -0.7861 |
| extra2 | 47.6130 / 33.6414 / 36.4235 | 36.81 | -1.2964 / -0.7393 / -0.5682 |
| extra3 | 183.7335 / 189.0404 / 182.3045 | 187.43 | 0.3194 / 0.0769 / 0.6044 |

The JPEG comparison subtracts the mean RGB of the matching v11 cover in `../.tmp/snapshot_v12/screenshots/`.
Each Scene 1 channel stays within one unit under the whole-image mean rule in WorldSpec.
The frames contain animation. The largest absolute differences at individual pixels were 177, 176, 212 in RGB order.
The separate offline comparison used the same animation clock for both production pages.
The two synchronized frames match in all 3,686,400 pixels. See `verify_out/sync.log`.

## Evidence

The five hero PNGs use `verify_out/chapters/<slug>/pose_1.png`.
The four later view sets use `verify_out/views/<slug>/pose_1.png` through `pose_6.png`.
The desktop profile supplies the six Scene 1 poses and six tour frames.
The JPEG covers and poses measure 1,600 × 900 pixels. The strip combines six 800 × 450 frames.
Each profile log uses `verify_out/<profile>/<profile>.log`.
The final audit uses `verify_out/audit-final.log`. The STE logs use `verify_out/ste-<tool>-<file>.log`.

## Assumptions and remaining work

The measured building limits define the footprint. The table reports box area, including empty streets.
The requested round report is the sole exception to the read-only rule for the audit harness.
The RGB limit applies to channel means. Individual animated pixels can exceed one unit.
All three profiles met their limits on the first run. No repeat was necessary.
The audit found no remaining geography or performance defects.

## Deferred (terrain locked)

None. No change to the terrain was necessary.

## Captures by key

| Chapter | Hero JPEG | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ch1 | [Cover](screenshots/chapter-ch1.jpg) | [Wall Meadow](verify_out/desktop-gpu/pose_1.png) | [Flower Slope](verify_out/desktop-gpu/pose_2.png) | [Outer Gate](verify_out/desktop-gpu/pose_3.png) | [Trost Overlook](verify_out/desktop-gpu/pose_4.png) | [Valley Aerial](verify_out/desktop-gpu/pose_5.png) | [Canal Arches](verify_out/desktop-gpu/pose_6.png) |
| ch139 | [Cover](screenshots/chapter-ch139.jpg) | [Late Sun](verify_out/views/ch139/pose_1.png) | [Trunk Valley](verify_out/views/ch139/pose_2.png) | [Town Crest](verify_out/views/ch139/pose_3.png) | [Market Roofs](verify_out/views/ch139/pose_4.png) | [Basin Aerial](verify_out/views/ch139/pose_5.png) | [Grove Edge](verify_out/views/ch139/pose_6.png) |
| extra1 | [Cover](screenshots/chapter-extra1.jpg) | [Memorial](verify_out/views/extra1/pose_1.png) | [Iron Fence](verify_out/views/extra1/pose_2.png) | [Vintage Cars](verify_out/views/extra1/pose_3.png) | [Stone Streets](verify_out/views/extra1/pose_4.png) | [City Aerial](verify_out/views/extra1/pose_5.png) | [Spire Overlook](verify_out/views/extra1/pose_6.png) |
| extra2 | [Cover](screenshots/chapter-extra2.jpg) | [Night Siege](verify_out/views/extra2/pose_1.png) | [Launchers](verify_out/views/extra2/pose_2.png) | [Air Raid](verify_out/views/extra2/pose_3.png) | [Burning City](verify_out/views/extra2/pose_4.png) | [Fire Aerial](verify_out/views/extra2/pose_5.png) | [Smoke Towers](verify_out/views/extra2/pose_6.png) |
| extra3 | [Cover](screenshots/chapter-extra3.jpg) | [Giant Tree](verify_out/views/extra3/pose_1.png) | [Hollow Arch](verify_out/views/extra3/pose_2.png) | [Trunk Ascent](verify_out/views/extra3/pose_3.png) | [Lost Streets](verify_out/views/extra3/pose_4.png) | [Ruin Aerial](verify_out/views/extra3/pose_5.png) | [Crown Flight](verify_out/views/extra3/pose_6.png) |

## Walls and scale

The diagram in `ref17` gives radii. Local geometry uses metres.
The district projects toward positive Z from the straight section of Wall Rose.

| Wall | Canon radius | Model | Height | Gates | Distance |
|---|---:|---|---:|---|---|
| Sina | 250 km | Outside the scene | — | None in view | 130 km inside Rose |
| Rose | 380 km | 5.3 km across Z = −536 | 50 m | 9 × 15 m and twin canal arches | 100 km inside Maria |
| Trost | Local | 360 m semicircle | 43 m | 9 × 15 m and twin canal arches | 360 m between gates |
| Maria | 480 km | Band at Z = 7464 | 50 m | None in view | 8 km from Rose represents 100 km |

Maria uses 8% of the canon gap. Only its silhouette and cap posts appear through the southern pass.
The city behind Rose extends 760 m into haze. The generator groups 8,010 houses in blocks across a strip about 3 km wide.

## Trost

The district follows `ref18`. It contains 1,555 gabled houses, two diagonal avenues, a ring road and a plaza.
The 9 × 10 m grid and close roof spacing follow `ref19`.
The keep at (66, −376) has a 32 × 26 m main block, four corner towers and a central spire at 78 m.
A 6.4 m walk follows the wall.
Both gates have oak leaves, iron fittings, a portcullis, a lintel, flanking wings and a guardhouse.

The canal runs 9,664 m along X = −96 from Z = −2200 to 7464.
Water spans 30 m at Y = −0.50 m. The 3.5 m stone banks reach Y = −0.40 m.
The bridges stand 54, 126, 196 and 266 m from Rose. Each bridge has three arches.
The nearest roof clears the water by 7.09 m.

The outer gate stands at (34, −176). Mills stand at (−6, −144) and (74, −144).
Twelve houses flank the road, 9.5 to 23.5 m beyond the gate. Two cars stand at (28, −160) and (40, −154).
The nearest point on an exterior prop lies 3.24 m beyond the wall centre line.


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

## Changed paths

- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/VERIFY_REPORT.md`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html`
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html`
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
- `G:/dev/projects/webgpu-demos-under-the-tree-v8/.tmp/audit-loop/round-01.md`

The verification tools also wrote captures and logs under `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/`.
Temporary checks used `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/.tmp/`.
Only the requested round report changed in the audit harness. The v11 snapshot remains intact.

## SHA-256

The 76 rows cover the three pages, two guides, verifier, source files, 12 gallery images and 41 PNG captures.
The manifest excludes the two reports and runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `ffcdc4f63f2f3682212ada90e239651e423e69d7a91a17038635fa153b99708d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `62eb893b783937a9df6bc594e16fafc3a10661626e1c6d691d4a0cae5cace65d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `102fb8bf26c55f84b154b8c4d3309e1bbbbda85f6d8d181ea1a459416d8f77d6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `f12c24350f557e8237ecc8b90d3b8e212c14e49ad63e66fc211dad8251f38728` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `0005ef10d0c1f049333a9d643c47952196b8d2866b701d0879c557810edfefb7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `517cc88cdbb86881aadc306aa9b61292d56edcf92b4b782d025015f4992ce74c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `283073ae07afab7cea0f090e716013b57ca4ce22cc6973d275f56b174a528e0e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `c460ebbe2e98e79acf5bb699d84da1c2d24ca7c6217947eb8f9d6a6157483c69` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `f341a6b155020e90a2c11ef25a2df9243dd93ea06099dae7039965cda5929148` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/geo.mjs` | `516a576dabfc5fd2c1de76e81057613689caf647a237f7661f263a9993fab4a3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `3d17a16109ba4c763cf77f5369e6ee189d857461b3b32312075097eb2db06fc1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `c5d15a58e14eec478c334a54b0628a626e21de9c065b5b10989301955e24357d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `86d9fbf0b51fca14fb998a17cbf645fdbd156103bef65068937d58b4c85f1f13` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `04dc326dba1c0da3ac9ab0d582f420715f609b32ed43a00539310133b1d97f23` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `c0d03082cabb3ba320fd9b3a773eb8eb9ce3077fcb90d456c9486434363f4a3f` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `8790dde70e697290ac9804b3fd35fa6a27c6b4bfd6b597cc0c93c83800c1a012` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `7c0a843bbc99a2955d08a94738ddfbd18bacabafd20bc26fe172e5f598355889` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `da4da34dd3765bf40d8016de1a71ad27d9aded90ecda76ab9d798a990b29141d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `56be9f985e5048d914a041508d71779d2591d8f6ab76e2a5ed7b18303bfedc92` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `e0b6c1908e5accb7d1c539739a0697b795cd3c3ab07ba77c407a1bd9ea71d6a2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `0e75ac103eaf1ce24cd81345776135550fca87a462d8eab0dfc12a4d8a7a66f8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `abb505453dc64c235ae6bae4dc386f0c4573c264ceae6a0315472e8567c700a6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `3b6362df2e9a8fe08ebf30f3613084a6083d8d20bb5b3a8b44b54d0a7de93b0a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_1.png` | `4c1f5b9520712f7fc5e9d9dd18292dbe3ec209c856b85d39706fcd86996a2f77` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_2.png` | `82da55707b359e50410b565508f7330ba9483ce89691762272a0090e417d4aca` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_3.png` | `3c00a970ca52f4ba590685dc85da21344ab0790bfdd1852a9c613c556abcef19` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_4.png` | `214e522450e5136b0eb7517642c62c8b91b4d5681fbe847293fd662fb312470c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_5.png` | `e83afbc2ba020c9a75e327820ff50a295080ecfe055a8a4a4a8b82b31d9e06d2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/pose_6.png` | `f2d6925a6ee1017a59291b5e7397baf5927cb730d7a3b987e9f4c03cbb4f4542` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_1.png` | `e549534ce72583c895fed4c8bd3315f97bbb3bb0f3bfa20d9b9a6539edf932f2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_2.png` | `6485992c61296f647e4d8c53fbc5960d0f6ca201e2e14626b620bf81bc169d15` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_3.png` | `5f0169544b224daf9d222c9245bd0153581220fb402f861f1a7e6d2489c240c9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_4.png` | `ef424563cc4f08728545f4d18d7ff5466d12e1224d719aa93908af4288349bb8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_5.png` | `0a919d5da0624152549d6a2cdf738d42dc8ae00efb525a6736c095ec743c5389` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/desktop-gpu/fly_6.png` | `76209dc633e81e36413595b77425b6f11044dbb3455929bae408621b100cb2f6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `37755ef14664b87265953e653ca445fc9649509f4e324725feec080a70d0d0cc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `f069caf64072301d82ff131a2f736c8e907454a4e8416962847f65eedaabf934` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `b46df7685488f6e9943a13967865e2fb2ddd99067443a6cf2de316746368541b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `288090b75f887200854ed6b4bedbb6fb4d530ae28ad64868f32eb5ac57a3ba66` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `315d970ba33da4599a8276578835c2e627f081e0d701ed530cc187e1185d2a73` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_1.png` | `d7cb81290519169000804ca7cba2e87f74c3ec77197f88c5d31aceb4aa6ed7d7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_2.png` | `4de42772be16bf4c3da4b68fee726b46b2a52f6e14a9173904357456066ad365` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_3.png` | `66816ab0ec614e21ff1ae69643b8724f83f4491b71c29a72f22f8af19a58f515` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_4.png` | `9512b566a61569e16ae61e3b4a6316d917b15962fdf0625dab33213d158f74c4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_5.png` | `32d054c739eff3afe618958233d6db0510f009e9c75aa5d38401acd723f4d043` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch139/pose_6.png` | `18372eec7a660525fc21e981ac8f7439a3e811484d05bf5955e2acc2e1fd74af` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_1.png` | `e760449f12206538665cb665d22e11e9ac0b6dbd58bc53e3192a768bdbfdc52d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_2.png` | `91ed2765e71ae23d89403999a817d3d2b08cbe65991020234b5c30404efc88d4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_3.png` | `5867d5d8079780b4a23127c53d652038ce51ce5eb4e994c74a889b6e64e4b02b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_4.png` | `31726512fa63ffb6f56079b0253839beed210b67a881eec5c227dc010077b056` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_5.png` | `26846619eaa9fa92f7b4088b933e9903af2caf6afb17614907589d98ec5e20fc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra1/pose_6.png` | `097d73150c0e2fe2a4e02a07e3abd9f29a5966f0e6225a59ede6f91466937a6e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_1.png` | `d9ac3c8807d5834f39373f104131d32721b1e0148001b84310fcce11741547b3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `27b06b9a74bff3b327befeb1abcccc03ec9982dab42f79fb408a71935c70fd46` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `018987992664d0c60145be75f94882e9b39ebd1d211e1462b800e0911c22f74b` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_4.png` | `9b49a99a095a7aaf2bdfb836cc4c587583bf46848d23945c735d3189d38dab3c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_5.png` | `2337f7cdd6c55eca9a080800f4f2d3398bfa8a58c5561a85009e1d522453a409` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra2/pose_6.png` | `08fadeb29bf0176fa747556cea9bf8ddb2c2bce7dbf06fe336ab111ae9ff630a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_1.png` | `144c275c2fe0db963dbbdb2861f5f8149a7dd367750a1778e1ad38c9e1d95cf3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `02fa9f7284d58b45f405e3431c68f6d2b74667667f626b8a79abe052b6aec526` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_3.png` | `0036eec2ad04f382e360e486cdd869969c80cdadded948ef6a0b12ad3f20c2ee` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_4.png` | `621f8dfef0c60548f4f09cf3f134f2a39639ce3c71122294cedbb42c102bd4de` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_5.png` | `75854b1f47048d78faad77480648278f628b9065c757fb867e1c783945df33dd` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/extra3/pose_6.png` | `0e44b9961a08aca5ae647c29f0a30f9e957809dfa3df3f8c9f9b6d025574e90f` |
