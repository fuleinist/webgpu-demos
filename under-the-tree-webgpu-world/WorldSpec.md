# Under the Tree

Five chapters share one hill, one summit tree and six views. One metre equals one world unit. Y points up.
The images supply the framing and palette. Omit people and text from every frame.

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
View 1 looks over the summit toward the valley in ch1 and ch139.
In ch1 the crown sits below the skyline. The wall crosses the valley between the hill and the roofs.
The second view frames the trunk on the left and opens the valley on the right.
For ch1, the sky band converts to linear 0.050/0.227/0.376. The foreground converts to 0.003/0.010/0.034.
For ch139, the upper band converts to 0.058/0.091/0.045. The foreground converts to 0.034/0.067/0.012.
The ink pages guide the distribution of light and dark. Night fire replaces the white paper in the fourth chapter.
Use the same 40.61° vertical field of view in landscape. The sources give no lens data.

## Geometry and layers

1. Sample vertical distance on a 320 × 64 × 320 grid with 0.5 m spacing. Place the plateau at 22 m.
2. Ease the slope into a plain by radius 70 m. Use Surface Nets and retain signed distances in 4³ bricks.
3. Use the far valley for ch1 and ch139. Use the original valley for the three extra chapters.
4. Draw the wall only in ch1. Keep the summit at (0, 22, 0).
5. Sort grass, flowers and stones in 16 × 16 cells. Reserve the camera positions and the spline path.
6. Replace the meadow with a paved road, a 14 m iron fence, hedges, cars and lamps for the memorial.
7. Break the towers and streets for the night view. Tilt two launchers toward aircraft. Add smoke, fires, embers and searchlights.
8. Plant conifers among collapsed roofs and mossy blocks in the last chapter. Remove the aircraft and fire.

### Layout in metres

| Feature | ch1 | ch139 | extra1 to extra3 |
|---|---|---|---|
| Town centre XZ | (0, −700) | (0, −700) | (0, −170) |
| Town radius | 460 | 470 | 110 |
| Wall radius / height / segments | 520 / 50 / 192 | None | None |
| Tree to near arc in XZ | 180 | — | — |
| Start of mountains from town centre | 700 | 700 | 290 |
| Half-width of valley | 1400 | 1400 | 520 |
| Height of central streets | 84 | 36 | — |

### Construction

Each valley mesh includes a plain and three ridges. The new ridges taper near the summit to keep the original hill clear.
In ch1 the panels overlap at each buttress. A lintel, two towers and a parapet frame the gate.
The approach bends east outside the hill mesh. Low rises and groves separate the summit from the gate.
The valley adds 272473 vertices and 155700 triangles for those rises and groves.
The ring lies beyond the 76 m limit on each horizontal movement axis.

The city uses a 79 × 79 grid with 12 m spacing. Offset the rows and columns to bend the streets.
Reserve every sixth column and every seventh row for avenues. Raise the streets toward the centre so the skyline clears the parapet.
Within 260 m, add pitched roofs, chimneys and occasional spires. Use boxes with tile colour on top for the outer blocks.
The grid and seed 306 limit ch1 to 3083 buildings and ch139 to 3227.

The counts below exclude the original conifers in ch139.

| Chapter | Detailed houses | Boxes | Spires on houses | City vertices | City triangles |
|---|---|---|---|---|---|
| ch1 | 1002 | 2081 | 12 | 119301 | 65256 |
| ch139 | 1011 | 2216 | 18 | 123435 | 67746 |

Keep the iron posts outside the hedge. Leave an opening toward view 1.
Break the roof lines and expose strips of reinforcement when the city falls.
Cover the last streets with grass, moss and hanging stems. Let the concrete frames show through the trees.

The full scatter starts with 102000 grass samples, 26000 flower samples and 1020 stones.
Reject flowers beyond 45 m. Keep about one flower in eight for the late sun.
Use three grass meshes and reduce petal segments with distance. Blend small colour patches into the meadow beyond 22 m.
Separate seeds control the trunk, city, forest and ground layers. Each change selects an existing buffer.

## Summit tree

Anchor the trunk at (0, 22, 0). Flute the bark and widen the root collar.
Extend the roots across the paving. Fork the limbs into smaller branches and scatter leaf sprays at their tips.
Use one mesh for all chapters. Change the height to 18, 20, 20, 26 and 42 m in sequence.
Use a 40-sided ring at each half metre along the original bole.
Displace each radius with three sine or cosine functions. Extend 15 roots into the ground.
Split 23 primary limbs three times. Bend the branch segments and vary the span of each fork.
Normalize the highest leaf to 20 m before the vertex shader applies the chapter scale.
Stretch the lower bole and narrow the upper crown in the last chapter. Apply the same transform to the shadows.

## Light

Each row gives linear RGB triples. Azimuth starts at −Z and increases toward +X. Angles use degrees.

| Chapter | Azimuth / elevation | Key | Zenith | Horizon | Cloud | Fog | Ambient | Grass | Tint | Bloom / shafts / fog density / cloud gap / exposure |
|---|---|---|---|---|---|---|---|---|---|---|
| ch1 | -93/25 | 1.65/1.47/1.12 | 0.028/0.36/0.72 | 0.32/0.73/1.03 | 0.94/1.26/1.38 | 0.16/0.37/0.58 | 0.28/0.47/0.64 | 0.12/0.25/0.055 | 0.84/1/1.14 | 0.055/0.63/0.00125/0/0.28 |
| ch139 | 22/19 | 2.45/1.97/1.14 | 0.05/0.084/0.114 | 0.38/0.55/0.61 | 0.26/0.31/0.35 | 0.42/0.48/0.4 | 0.29/0.36/0.32 | 0.125/0.23/0.078 | 1.05/1.03/0.85 | 0.067/2/0.00095/0.15/0.34 |
| extra1 | 65/44 | 2.1/1.62/1.03 | 0.58/0.58/0.53 | 1.1/0.95/0.71 | 1.25/1.08/0.77 | 0.86/0.69/0.47 | 0.73/0.65/0.51 | 0.39/0.36/0.18 | 1.08/0.96/0.79 | 0.045/0.55/0.006/0.08/1.04 |
| extra2 | -24/38 | 0.38/0.48/0.82 | 0.013/0.019/0.047 | 0.23/0.089/0.058 | 0.087/0.091/0.15 | 0.25/0.109/0.078 | 0.27/0.27/0.39 | 0.19/0.19/0.17 | 1.09/0.94/0.96 | 0.14/1/0.009/0/0.35 |
| extra3 | 14/56 | 1.33/1.46/1.39 | 0.87/1/1.05 | 1.6/1.8/1.72 | 2/2/1.94 | 1.06/1.22/1.2 | 0.85/1/0.97 | 0.29/0.39/0.26 | 0.93/1/0.96 | 0.034/0.41/0.004/0/1.35 |

Bake surface detail, ambient visibility and cloud noise. Refresh the cloud panorama and directional shadows when the chapter changes.
Use a 1024 × 1024 detail map. The close shadow map covers 84 m.
The wide map covers 1440 m around (0, 40, −610) in the first two chapters.
The other chapters retain 420 m around (0, 20, −65).
Cloud noise fills a 128³ volume. A 4096 × 1024 panorama stores the light through the clouds.
Shade the sky with Rayleigh and Mie terms. Mix distant surfaces with the fog colour.
Render into RGBA16Float. Integrate shafts at half resolution. Filter by depth before the final composite.
Use six levels of bloom, a vignette, one ACES curve, gamma and triangular dither.

## Cameras

| View | Eye XYZ | Target XYZ |
|---|---|---|
| 1 · Flowers, ch1 and ch139 | 15,62,72 | 14,45.5,0 |
| 1 · Flowers, extra1 to extra3 | 28,21.85,6 | -1,26.35,-4 |
| Valley | 1,29.1,12.6 | 4,25.8,0 |
| Plaza | -9,24,12 | 3,26,1 |
| Street | 4,23.5,16 | 0,26.5,0 |
| Regrowth | 58,41,71 | 8,39,0 |
| Aerial | 25,82,45 | 0,16,-10 |

Only view 1 changes in ch1 and ch139. The original view points west and misses most of the new city.
Views 2 to 6 and the tour retain their coordinates in all five chapters.
At the exact starting position of view 1, a chapter change selects the corresponding framing.

## Tour

The closed Catmull–Rom spline takes 60 seconds. Sample each tenth of a second to check clearance.

| Seconds | Eye XYZ | Target XYZ |
|---|---|---|
| 0 | 28,21.85,6 | -1,26.35,-4 |
| 6 | 21,24,14 | 0,25,1 |
| 12 | 1,29.1,12.6 | 4,25.8,0 |
| 18 | -15,26,16 | 0,28,0 |
| 24 | -36,39,5 | 0,28,1 |
| 30 | -33,54,-8 | 0,24,-3 |
| 36 | 0,68,-10 | 0,22,0 |
| 42 | 34,52,-8 | 0,25,-4 |
| 48 | 31,35,-5 | 0,27,-7 |
| 54 | 30,25,0 | 0,26,-8 |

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
