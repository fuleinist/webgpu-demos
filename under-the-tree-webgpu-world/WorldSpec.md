# Under the Tree

Five chapters share one hill, one summit tree and one aligned valley town. One metre equals one world unit. Y points up.
Each chapter has six unique views and its own 60-second tour. Omit people and text from every frame.

## Reference and frame

Pillow measured four horizontal bands of equal height in each source. Each cell gives mean sRGB bytes or grey.

| Chapter | Source pixels | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|---|
| ch1 | 736 × 746 | 63/131/165 | 42/90/114 | 39/65/56 | 9/25/52 |
| ch139 | 750 × 375 | 68/85/60 | 97/110/86 | 77/93/50 | 52/73/28 |
| extra1 | 523 × 631 | 166 | 207 | 179 | 208 |
| extra2 | 457 × 409 | 206 | 166 | 154 | 188 |
| extra3 | 453 × 1069 | 235 | 251 | 203 | 189 |

The map places the hill outside the central district. The seventh image sets the framing for ch1.
View 1 frames each chapter against its reference image: `ref1` for `ch1`, `ref2` for `ch139`, `ref3` for `extra1`, `ref4` for `extra2` and `ref5` for `extra3`.
Use the same 40.61° vertical field of view in landscape. The sources give no lens data.

## Geometry and layers

1. Sample vertical distance on a 320 × 64 × 320 grid with 0.5 m spacing. Place the plateau at 22 m.
2. Ease the slope into a plain by radius 70 m. Use Surface Nets and retain signed distances in 4³ bricks.
3. Use the far valley ring and foothills for all five chapters so the town never hits the inner ridge.
4. Draw the wall only in `ch1`. Keep the summit at `(0, 22, 0)`.
5. Sort grass, flowers and stones in 16 × 16 cells. Reserve all 30 camera positions and all 3,000 tour samples.
6. Remove the old near-hill building ring for `extra1` to `extra3`. Keep the chapter props at the hill.
7. Add the paved road, 14 m iron fence, hedges, lamps and vintage cars for `extra1`.
8. Keep exposed roots, two tilted launcher trucks, two swept aircraft formations, rubble, fires and embers for `extra2`.
9. Add valley smoke columns and fire flares across `(0, -700)` in the `extra2` particle shader.
10. Keep broken walls, lintels, moss, ivy, rubble and conifers for `extra3`. Omit aircraft, fires and smoke.

### Aligned layout in metres

| Feature | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| Town centre XZ | (0, −700) | (0, −700) | (0, −700) | (0, −700) | (0, −700) |
| Town radius | 460 | 470 | 470 | 470 | 470 |
| Wall radius / height / segments | 520 / 50 / 192 | None | None | None | None |
| Tree to near wall arc in XZ | 180 | — | — | — | — |
| Start of mountains from town centre | 700 | 700 | 700 | 700 | 700 |
| Half-width of valley | 1400 | 1400 | 1400 | 1400 | 1400 |
| Height of central streets | 84 | 36 | 36 | 36 | 36 |
| Tree height | 18 | 20 | 20 | 26 | 42 |
| Valley town look | Intact tile roofs | Intact tile roofs | 5–7 storey stone houses | Broken towers and fires | Collapsed mossy ruins |

### Construction

The unified far valley mesh includes a plain and three ridges. Low rises and groves fill the foothills outside the hill mesh.
In `ch1` the wall panels overlap at each buttress. A lintel, two towers and a parapet frame the gate.
The approach bends east outside the hill mesh.

The city generator uses a 79 × 79 grid with 12 m spacing and seed `306`. Offset the rows and columns to bend the streets.
Reserve every sixth column and every seventh row for avenues. Raise the streets toward the centre so the skyline clears the parapet.
In `extra1`, stone blocks rise 15 to 21.5 m with pitched roofs, cornices, chimneys and occasional spires inside 260 m.
In `extra2`, dark concrete blocks rise 10 to 46 m with lean and tilted roof slabs inside 260 m.
In `extra3`, collapsed mossy blocks sit 1.4 to 10.9 m high with lean and broken slabs inside 260 m.

| Chapter | Town buildings | Centroid XZ | Distance from (0, −700) | City vertices | City triangles |
|---|---|---|---|---|---|
| ch1 | 3083 | (−0.12, −699.36) | 0.65 m | 119301 | 65256 |
| ch139 | 3227 | (1.70, −701.38) | 2.19 m | 123435 | 67746 |
| extra1 | 3195 | (−1.00, −699.77) | 1.03 m | 198967 | 105522 |
| extra2 | 3195 | (−1.00, −699.77) | 1.02 m | 104697 | 59316 |
| extra3 | 3195 | (−1.02, −699.78) | 1.04 m | 99897 | 56916 |

The full scatter starts with 102000 grass samples, 26000 flower samples and 1020 stones.
Reject flowers beyond 45 m. Keep about one flower in eight for the late sun.

## Summit tree

Anchor the trunk at `(0, 22, 0)`. Flute the bark and widen the root collar.
Extend 15 roots across the paving. Split 23 primary limbs three times and add leaf sprays at their tips.
Normalize the highest leaf to 20 m before the vertex shader scales to 18, 20, 20, 26 and 42 m.
Stretch the lower bole and narrow the upper crown in `extra3`. Apply the same transform to the shadows.

## Light

Each row gives linear RGB triples. Azimuth starts at −Z and increases toward +X. Angles use degrees.
Lower fog density in `extra1`, `extra2` and `extra3` so the aligned valley town reads clearly behind the hill.

| Chapter | Azimuth / elevation | Key | Zenith | Horizon | Cloud | Fog | Ambient | Grass | Tint | Bloom / shafts / fog density / cloud gap / exposure |
|---|---|---|---|---|---|---|---|---|---|---|
| ch1 | -93/25 | 1.65/1.47/1.12 | 0.028/0.36/0.72 | 0.32/0.73/1.03 | 0.94/1.26/1.38 | 0.16/0.37/0.58 | 0.28/0.47/0.64 | 0.12/0.25/0.055 | 0.84/1/1.14 | 0.055/0.63/0.00125/0/0.28 |
| ch139 | 22/19 | 2.45/1.97/1.14 | 0.05/0.084/0.114 | 0.38/0.55/0.61 | 0.26/0.31/0.35 | 0.42/0.48/0.4 | 0.29/0.36/0.32 | 0.125/0.23/0.078 | 1.05/1.03/0.85 | 0.067/2/0.00095/0.15/0.34 |
| extra1 | 65/44 | 2.1/1.62/1.03 | 0.58/0.58/0.53 | 1.1/0.95/0.71 | 1.25/1.08/0.77 | 0.86/0.69/0.47 | 0.73/0.65/0.51 | 0.39/0.36/0.18 | 1.08/0.96/0.79 | 0.045/0.55/0.0014/0.08/1.04 |
| extra2 | -24/38 | 0.38/0.48/0.82 | 0.013/0.019/0.047 | 0.23/0.089/0.058 | 0.087/0.091/0.15 | 0.25/0.109/0.078 | 0.27/0.27/0.39 | 0.19/0.19/0.17 | 1.09/0.94/0.96 | 0.14/1/0.0016/0/0.35 |
| extra3 | 14/56 | 1.33/1.46/1.39 | 0.87/1/1.05 | 1.6/1.8/1.72 | 2/2/1.94 | 1.06/1.22/1.2 | 0.85/1/0.97 | 0.29/0.39/0.26 | 0.93/1/0.96 | 0.034/0.41/0.0011/0/1.35 |

Use a 1024 × 1024 detail map. The close shadow map covers 84 m around `(0, 29, 0)`.
The wide shadow map covers 1440 m around `(0, 40, -610)` in all five chapters.
Cloud noise fills a 128³ volume. A 4096 × 1024 panorama stores the light through the clouds.
Render into RGBA16Float. Integrate shafts at half resolution. Use six levels of bloom, one ACES curve, gamma and triangular dither.

## Cameras

Each chapter defines six unique named views (30 total). View 1 is the hero framing. Free movement clamps XZ inside `[-900, 900] × [-1250, 260]` and Y inside `[0.56, 400]`.

### ch1 — To You, 2,000 Years From Now

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Wall Meadow | 15, 62, 72 | 14, 45.5, 0 |
| 2 | Flower Slope | 18, 26.5, 24 | -1, 26.5, -2 |
| 3 | Outer Gate | 32, 38, -105 | 12, 32, -195 |
| 4 | Wall Walk | 145, 82, -155 | -20, 48, -320 |
| 5 | Valley Aerial | 165, 180, 115 | 0, 35, -480 |
| 6 | Hill Crest | 72, 62, 48 | 4, 34, -40 |

### ch139 — Toward the Tree on That Hill

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Late Sun | 15, 62, 72 | 14, 45.5, 0 |
| 2 | Trunk Valley | 6, 29.5, 14.5 | 0, 26, -10 |
| 3 | Town Crest | -4, 56, -195 | 0, 32, -680 |
| 4 | Market Roofs | 95, 72, -320 | -30, 36, -720 |
| 5 | Basin Aerial | 175, 185, 110 | 0, 30, -520 |
| 6 | Grove Edge | 74, 62, 56 | 8, 34, -120 |

### extra1 — The city remembers

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Memorial | 10, 28.5, 32 | -1, 28, -120 |
| 2 | Iron Fence | -18, 27, 16 | 1, 26, 0 |
| 3 | Vintage Cars | 20, 27.5, -22 | -4, 24.2, -11 |
| 4 | Stone Streets | 4, 68, -210 | 0, 34, -700 |
| 5 | City Aerial | 170, 180, 110 | 0, 32, -500 |
| 6 | Clock Plaza | 120, 78, 60 | -20, 34, -500 |

### extra2 — War at night

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Night Siege | 2, 25.5, 29 | -2, 30, -100 |
| 2 | Launchers | 20, 25.8, 14 | -2, 26.5, -6 |
| 3 | Air Raid | -24, 38, 24 | -14, 46, -140 |
| 4 | Burning City | 12, 68, -210 | -10, 36, -700 |
| 5 | Fire Aerial | 175, 185, 115 | 0, 34, -510 |
| 6 | Smoke Towers | -120, 76, 65 | 10, 42, -520 |

### extra3 — Ruins and the giant tree

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Giant Tree | 8, 33, 66 | 0, 41, 0 |
| 2 | Broken Walls | 20, 25.5, 12 | 4, 24.5, -6 |
| 3 | Mossy Rubble | -26, 28, 16 | -4, 30, -2 |
| 4 | Lost Streets | 0, 62, -205 | 0, 28, -700 |
| 5 | Ruin Aerial | 175, 185, 115 | 0, 32, -500 |
| 6 | Conifer Slope | 68, 60, 56 | 0, 38, 0 |

## Tours

Each chapter builds a closed 60-second Catmull–Rom spline through its six views at 10-second intervals (0, 10, 20, 30, 40 and 50 s).
The builder samples each tenth of a second (600 samples per chapter, 3000 total) and fails if any point breaks terrain or world-bound clearance.

| Seconds | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| 0 | Wall Meadow | Late Sun | Memorial | Night Siege | Giant Tree |
| 10 | Flower Slope | Trunk Valley | Iron Fence | Launchers | Broken Walls |
| 20 | Outer Gate | Town Crest | Vintage Cars | Air Raid | Mossy Rubble |
| 30 | Wall Walk | Market Roofs | Stone Streets | Burning City | Lost Streets |
| 40 | Valley Aerial | Basin Aerial | City Aerial | Fire Aerial | Ruin Aerial |
| 50 | Hill Crest | Grove Edge | Clock Plaza | Smoke Towers | Conifer Slope |

## Sound and quality

Filter generated noise for wind, distant air, leaves and fire. Change the gains at 10 Hz with height, speed and chapter.
Send part of each layer through a short convolution reverb.

| Tier | Scatter | Samples per pixel | Shadow width | Shaft steps | Minimum pixels |
|---|---|---|---|---|---|
| High | Full | 4 | 4096 | 34 | 500000 |
| Medium | Half | 4 | 2048 | 24 | 350000 |
| Low | Quarter | 1 | 2048 | 12 | 250000 |

Reduce resolution before draw distance. A load marker selects a lower tier after a crash when possible.
Clear the marker on normal exit or after 15 seconds of rendering.
Keep camera state in a Float64Array and send 64 floats to the GPU.
Reuse the pass descriptors, cell order and submission list across frames.
