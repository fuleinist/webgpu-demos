# Under the Tree verification for v11

## Result

Scene 1 uses the gate at (34, −536) as the centre of Trost. The other chapters keep the v9 town at (0, −700).
The rebuild started at `1df417d`. The reference files and snapshot stayed outside the build.
All three profiles passed. The verifier reported zero page, console, WGSL and validation errors.
The offline test reported zero network requests. The build produced identical bytes twice for each HTML file.

| Page | Bytes | Gzip bytes |
|---|---:|---:|
| index.html | 103615 | 43822 |
| dev.html | 132891 | 51655 |
| readable.html | 131806 | 51239 |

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
The v9 disc remains in the four later chapters only.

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

## Terrain and views

The tree stands 177.08 m from the Trost centre line and 536 m from Rose.
Subtracting the 70 m hill radius and 4.7 m cap projection leaves 102.38 m of clear ground.
The mountain mesh starts at 2,200 m from the shared valley origin. Its peak reaches 311.43 m.
All five chapters draw the same three terrain meshes. The following signature covers the meshes before shader changes.

`911d36878be88d7aa620bea0c45c0277285782dc4a04087f2686bba68bd96d66`

The Scene 1 shader clears the canal, levels the lots and lowers the southern pass.
Wall Meadow uses eye (17, 31, 29) and target (7, 24, −180).
Trost Overlook shows the streets and bridges. Valley Aerial looks outward from behind Rose toward Maria.
Canal Arches faces Rose from inside the district. Each chapter retains six distinct labels and its own tour.
The final leg of the first tour adds up to 42 m of altitude.
The audit checks 600 samples of that tour against both walls.

## GPU profiles

Chromium used ANGLE D3D11 on an NVIDIA GeForce RTX 3090 for all profiles.
Laptop and mobile use simulated viewports and quality levels. The mobile profile uses a device pixel ratio of two.
The verifier samples a shorter interval on mobile.

| Profile | Viewport | Seconds | Samples | Mean ms | p99 ms | Peak ms | RAF fps |
|---|---|---:|---:|---:|---:|---:|---:|
| desktop-gpu | 2560x1440 | 60.0 | 3609 | 4.952 | 9.257 | 11.399 | 60.0 |
| laptop | 1920x1080 | 60.0 | 3605 | 4.153 | 7.367 | 10.127 | 60.0 |
| mobile | 844x390 | 39.3 | 2359 | 4.211 | 5.691 | 16.659 | 60.0 |

The mean limits are 11, 16.7 and 33.3 ms. The peak limits are 16.7, 22 and 50 ms.
The renderer culls blocks outside the frustum. Low cameras outside Trost skip the district roofs behind the wall.
The shadow passes include all blocks.
The new draw loop uses indices, scalars and existing buffers. Source review covered allocation in the frame path.
The checks did not measure heap allocations inside the browser or driver.

## Chapter colours

Pillow measured mean RGB across each full PNG and the corresponding v9 JPEG in `../.tmp/snapshot_v11/screenshots/`.
Each delta subtracts the v9 JPEG mean. The last column compares the two JPEGs.
The 10-unit limit applies to the four later chapters.

| Chapter | v9 JPEG | v11 PNG | PNG delta | JPEG delta |
|---|---|---|---|---|
| ch1 | 47.26 / 77.06 / 84.76 | 51.55 / 79.70 / 86.66 | 4.29 / 2.64 / 1.90 | 4.30 / 2.62 / 1.95 |
| ch139 | 82.79 / 87.95 / 53.71 | 82.78 / 87.94 / 53.65 | -0.01 / -0.02 / -0.06 | -0.01 / -0.02 / -0.02 |
| extra1 | 163.09 / 168.58 / 151.19 | 163.00 / 168.60 / 151.06 | -0.09 / 0.02 / -0.13 | -0.01 / 0.00 / -0.01 |
| extra2 | 48.93 / 34.45 / 36.93 | 48.91 / 34.38 / 36.98 | -0.03 / -0.07 / 0.05 | -0.07 / -0.06 / -0.04 |
| extra3 | 183.67 / 189.12 / 181.96 | 183.44 / 188.96 / 181.74 | -0.23 / -0.16 / -0.22 | 0.03 / -0.05 / -0.03 |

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
| ch1 | Trost Overlook | [`verify_out/views/ch1/pose_4.png`](verify_out/views/ch1/pose_4.png) | [`screenshots/pose_4.jpg`](screenshots/pose_4.jpg) |
| ch1 | Valley Aerial | [`verify_out/views/ch1/pose_5.png`](verify_out/views/ch1/pose_5.png) | [`screenshots/pose_5.jpg`](screenshots/pose_5.jpg) |
| ch1 | Canal Arches | [`verify_out/views/ch1/pose_6.png`](verify_out/views/ch1/pose_6.png) | [`screenshots/pose_6.jpg`](screenshots/pose_6.jpg) |

The [tour strip](screenshots/flythrough-strip.jpg) contains six 800 × 450 frames from the desktop tour.
The source frames are `verify_out/desktop-gpu/fly_1.png` through `fly_6.png`.
Each desktop PNG measures 2,560 × 1,440 pixels. Each gallery frame measures 1,600 × 900 pixels.

## Commands and exit codes

Bash ran the checks from the project directory. Each WebGPU command used `NODE_OPTIONS='--import=./source/angle.mjs'`.

| Check | Exit | Evidence |
|---|---:|---|
| `cd source && npm run build:dev && npm run build` | 0 | HTML sizes above |
| Desktop, laptop and mobile profiles | 0 each | `verify_out/<profile>/<profile>.log` |
| Five chapter captures | 0 each | `verify_out/chapters/<chapter>.log` |
| Six Scene 1 views | 0 | `verify_out/views/ch1.log` |
| `node source/test.mjs index.html` | 0 | `verify_out/test.log` |
| `node source/controls.mjs` | 0 | `verify_out/controls.log` |
| `node source/hours.mjs` | 0 | `verify_out/hours.log` |
| `node source/terrain.mjs` | 0 | `verify_out/terrain.log` |
| `node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile` | 0 | `verify_out/audit.log` |
| Repeat build and `sha256sum -c .tmp/final.sha` | 0 | All three pages match |

The verifier used `node skill/scripts/verify_world.mjs --html dev.html --out verify_out/<profile> --profile <profile>`.
For each chapter it used the desktop profile with `--poses 1 --skip-bench --query "chapter=<chapter>"`.
For the six views it used `--poses 6 --skip-bench --query "chapter=ch1"`.

## Changed files

All changed deliverables use `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/` as the root.
The table below gives absolute paths and hashes for the source, builds, guides, captures and verification inputs.

| Group | Files relative to the root |
|---|---|
| Scene and checks | `source/src/world.js`, `source/src/main.js`, `source/src/shaders.js`, `source/audit.mjs` |
| Pages | `index.html`, `dev.html`, `readable.html` |
| Documents | `WorldSpec.md`, `README.md`, `VERIFY_REPORT.md` |
| Gallery | `screenshots/chapter-*.jpg`, `screenshots/pose_1.jpg` through `screenshots/pose_6.jpg`, `screenshots/flythrough-strip.jpg` |
| Local evidence | `verify_out/` |

## SHA-256

The 45 rows cover three pages, two guides, the verifier, the source files, 12 gallery images and 11 evidence frames.
The list excludes this report and runtime logs.

| Absolute path | SHA-256 |
| --- | --- |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/index.html` | `37abe9ada6f3ff5cf2fd98894dc34b69bd12ab78a09f3fd31cd8fbb41f201764` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/dev.html` | `b78577bde75aa30ea1ff711e96817bfdc80a843aa2bb6fa05b7361572ef6abce` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/readable.html` | `f6a6255a92705ca2035a8486bb576609a43a1327d5a64e2d6645a00dac7028ee` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/README.md` | `281d64bc2519979437573fa173ef50411d1a339e294d98d081dc8fff343f02bc` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/WorldSpec.md` | `4199c6baa4522bda37aa2371251b1cb9f65a6c8567a7c3ddac0ac8530652b8df` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/audit.mjs` | `061bedf41445fe737d165e52be8468a4b8724382bc173d1d71f89172f85624be` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/controls.mjs` | `58f7664dd7ae77202d11dd3cad6850527815416fce2c5be258f0a4c248fdbd58` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/main.js` | `7140a18856afb74abd6091dc09ed89698dac00f76d8bc1838e10e5b07e26c255` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/shaders.js` | `12506a7e2abeb5122f3cbc009e18e5e79f267a9c76e3fd82663f95d349d711b3` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/src/world.js` | `abd263a225bdf13bf84d1cbbee8f135bf5b20055bfdd25ae00106b662bab546a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/template.html` | `6fc66d8aba26fbc1302b0b729fac68a2fa8d963b9b22ddc50009d359fec5dd8a` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/terrain.mjs` | `b80c89eb5ec557a635734cba21977979a8b76243435cd72416a9d71f2c6111f6` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `49344b8834376770046fb7fb62a85555c85401085095356edcf0e55c0182b1d0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `76d0f9cbb9a6891809f60e9f16a0444fed295ae8a7055a764433b19f6aae0027` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `e85d0eaaefa904657e532191d2a5990a1921f6661396b34a4d88395d44fcb2d9` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `4e86af30e3c7fd8a8e5672ae2725edc73df419aae31f412507b17571cd32b042` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `5502161564f710124f9f4f3f1cc43250f366909a89fbeadbd5d3d2ca27659db0` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `732d428895411c5c3ba526d3b25b6e9bd5cfa214268004472083351e97a65d23` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `095fc8392b464de84fefc3cd800fac259a32a72787864659dc0d2a24fc498dd1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `d2148f35b166a7f8516802080b6edb328a4454d85a86f501db4caae18c07a20d` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `9fce732ebf50262372973dc9e6c90228e3ad10b474b4f0d240a38d57a0206bd4` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `29f5c2c19b08888aa1dc9c61e00efc77d002179809ccd535acbf251cd592aec2` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `4c050af1648dc6dbdfe9b749666799db26775ad2753fd8f0ca2ba06f3be835ee` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `b052293e295cb51f8cbe8ee4ed62553216cfff8316f12dd9033d571e6b8d7d32` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_1.png` | `77d813aae22aac0cba25f4c528a2fbc1b49ce761c4434783412c110dcc6cb624` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_2.png` | `9609e77777e4f748a2a70bfe20f2b3e0c65526815645272f65e893009afc4937` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_3.png` | `ade1947b0d1cec47ed28fea9a40fa159f49ab37d1321287f89f6e446d0860e45` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_4.png` | `184dbff39e28750e59fb5002177f892a92df6232dbf3480b29b025e0c3b680ee` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_5.png` | `4eadbe13bc105b8fa650c21f17ba0309eedeba1f96fa8329bb35a790f36bd4c8` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/views/ch1/pose_6.png` | `9a1f05e81627347369849efc15a3a9b21b115db05b9d3a30d1e54e22add7d6fe` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch1/pose_1.png` | `d2cad6b89f0374cb10c37e031cebf9180ecaf2766af886129420ff7f346077f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/ch139/pose_1.png` | `f464f069ae321fcea9d2367c8649cdd2f645679f4cac7c13a2809686d483e314` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra1/pose_1.png` | `bf5856459d8aef8d726e36661d917fa812d8b94044ed9c2ca1b6967847cfc2b5` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra2/pose_1.png` | `54d6cd5c590219af831bff8f1f450428910cf30d0eedaf0120288d0b3bf802d1` |
| `G:/dev/projects/webgpu-demos-under-the-tree-v8/under-the-tree-webgpu-world/verify_out/chapters/extra3/pose_1.png` | `ddc764a0f37c6a04472a7b0986c78dd252e347ad2e89bba8e3f0303d3eda7863` |
