# Under the Tree

Five chapters share one hill, one summit tree and one aligned valley town. One metre equals one world unit. Y points up.
Each chapter has six unique views and its own 60-second tour. Omit people. Limit scene text to the aircraft markings.

## Reference and frame

Pillow measured four horizontal bands of equal height in each source. Each cell gives mean sRGB bytes or grey.

| Chapter | Source pixels | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|---|
| ch1 | 736 × 746 | 63/131/165 | 42/90/114 | 39/65/56 | 9/25/52 |
| ch139 | 750 × 375 | 68/85/60 | 97/110/86 | 77/93/50 | 52/73/28 |
| extra1 | 523 × 631 | 166 | 207 | 179 | 208 |
| extra2 | 457 × 409 | 206 | 166 | 154 | 188 |
| extra3 | 453 × 1069 | 235 | 251 | 203 | 189 |

The red circle in `ref15` places Eren's tree outside Trost, between Wall Rose and Wall Maria. The seventh image sets the framing for ch1.
View 1 frames each chapter against its reference image: `ref1` for `ch1`, `ref2` for `ch139`, `ref3` for `extra1`, `ref4` for `extra2` and `ref5` for `extra3`.
Use `ref8` for the carriers and `ref9` for the arch and flock.
Use `ref10` for the X-47B silhouette and `ref11` for the memorial fence and cars. Omit all figures.
Use `ref12` for the main gate and `ref13` for the canal. Use `ref14` for the gate district and `ref15` for the wall order.
The landscape field of view starts at 40.61° vertically. The sources give no lens data.
In `ch1`, increase it gradually to 49.88° between heights of 240 m and 840 m.

### Rendered palette baseline

The source table describes the reference art. The approved renders give the following mean RGB values for the same four bands.
Keep the v7 target for Wall Meadow and the v4 targets for the other chapters.
Compare each channel with the approved render at a tolerance of 10 units. Retain the source measurements for comparison.

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 70.37/116.35/142.62 | 42.60/70.36/88.86 | 37.38/60.48/61.67 | 29.24/52.03/34.34 |
| ch139 | 104.04/106.44/79.90 | 86.24/86.92/64.19 | 77.09/79.87/45.28 | 61.76/76.55/22.30 |
| extra1 | 166.37/179.44/161.35 | 171.01/174.67/167.96 | 150.35/154.20/135.19 | 159.37/164.07/134.38 |
| extra2 | 38.78/33.08/42.28 | 48.68/30.25/30.73 | 74.64/41.44/28.91 | 39.46/36.38/45.10 |
| extra3 | 221.65/224.56/222.58 | 214.86/217.85/215.35 | 198.91/203.22/199.10 | 90.90/103.53/83.66 |

## Geometry and layers

1. Sample vertical distance on a 320 × 64 × 320 grid with 0.5 m spacing. Place the plateau at 22 m.
2. Ease the slope into a plain by radius 70 m. Use Surface Nets and retain signed distances in 4³ bricks.
3. Use the far valley ring and foothills for all five chapters so the town never hits the inner ridge.
4. Draw the walls only in `ch1`. Keep the summit at `(0, 22, 0)`.
5. Sort grass, flowers and stones in 16 × 16 cells. Reserve all 30 camera positions and all 3,000 tour samples.
6. Remove the old near-hill building ring for `extra1` to `extra3`. Keep the chapter props at the hill.
7. Keep the iron fence at radius 14 m in `extra1`. Keep its finials, low hedges, benches and three vintage cars.
8. Keep exposed roots, two tilted launcher trucks, two flying-wing formations, rubble, fires and embers for `extra2`.
9. Add valley smoke columns and fire flares across `(0, -700)` in the `extra2` particle shader.
10. Keep broken walls, lintels, fallen roof beams, moss, ivy, rubble and conifers for `extra3`. Omit aircraft, fires and smoke.

### Aligned layout in metres

| Feature | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| Town centre XZ | (0, −700) | (0, −700) | (0, −700) | (0, −700) | (0, −700) |
| Town radius | 470 | 470 | 470 | 470 | 470 |
| Wall Rose radius / height / segments | 520 / 50 / 192 | None | None | None | None |
| Wall Sina / Wall Maria radii | 161.2 / 880 | None | None | None | None |
| Tree to Rose / Maria in XZ | 180 / 180 | — | — | — | — |
| Start of mountains from town centre | 2200 | 2200 | 2200 | 2200 | 2200 |
| Half-width of valley | 3200 | 3200 | 3200 | 3200 | 3200 |
| Maximum street height | 44 | 34 | 34 | 34 | 34 |
| Tree height | 18 | 20 | 20 | 26 | 168 |
| Valley town look | Intact tile roofs | Intact tile roofs | 5–7 storey stone houses | Broken towers and fires | Collapsed mossy ruins |

### Construction


The plain extends beneath three distant ridges. Low rises and groves fill the foothills near the summit. Only `ch1` hides trees along the canal and at the gate district.
The ridges start at 2,200, 2,380 and 2,560 m from the town centre.
Keep each ridge peak between 220 and 320 m. Omit props and gates on the mountains.
The haze covers at least 82% of the terrain colour from radius 2,200 m.

In `ch1` the wall panels overlap at each buttress. The main gate has an 8.2 m wide by 14.1 m tall stone frame below Wall Rose.
A recessed stone frame, projecting lintel, central keystone, transom beam and forged iron portcullis frame the gate. Two wall pilasters rise beside it.
Solid double-leaf dark oak doors (8.2 m wide by 9.6 m tall) with iron strap hinges and brass bosses fill the lower opening.
Two low stone gatehouse wings with sloped terracotta roofs flank the gate bay.
A stone guardhouse sits above the gate. It measures 7.2 m wide, 2.7 m tall and 3.15 m deep. Total top height is 18.17 m.
It has corner pilasters, a shallow roof and three embrasures.
### Trost and the three walls

Wall Rose surrounds the town at a radius of 520 m. Trost includes the town and its gate district.
Eren's tree stands at radius 700 m, outside Trost. The tree clears Rose by 180 m and Maria by 180 m.
A 30 m wall follows a 65 m arc radius from the gate centre. Both ends meet Wall Rose.
The district covers 6,812.73 m², or 0.802% of the area inside Wall Rose.
The road passes through an 8 m by 12 m opening opposite the main gate.
Six houses stand on each side. The houses measure 6.9 to 8.6 m in height and 9.2 to 12.6 m in depth.
Each house has plaster walls, a terracotta roof and a stone chimney.
Two Dutch windmills stand 40 m to either side along the arc and 32 m beyond Wall Rose.
Their nominal heights are 16.5 m and 17.2 m. Each has an octagonal tower, a timber gallery and four lattice sails.

Wall Sina forms the inner ring at 161.2 m. Wall Maria forms the outer ring at 880 m.
Both walls rise 50 m above the local street plateau. Their foundations extend below the lower streets near the water.
Use the masonry, buttresses and parapets of Wall Rose.
Give Sina and Maria three road gates each at intervals of 120°. Each opening measures approximately 9 m by 15 m.
Keep the gate approaches clear for 23 m on each side.
Give Sina two water arches and Maria one. Each arch spans 24 m and has a 9 m crown.

### Canal and streets

Measure distance along the canal from the town centre. Positive distances point toward the meadow at azimuth `−5 × 2π / 192`.
The straight canal runs 3,000 m from −800 m to +2,200 m. It crosses 940 m of town and 1,040 m inside Rose.
The canal starts inside Maria. It passes under Maria at +880 m and ends at the mountain foot.
Both ends widen from 16 m to 28 m before a semicircular bank closes each basin.
The water widens to 30 m at both crossings of Wall Rose.
Each crossing has two 13.5 m elliptical arches with a 7.8 m crown and a 3 m pier.
Pale limestone blocks, keystones and pilasters frame the arches.
Inside Wall Rose, provide masonry banks, two 3.5 m towpaths and 11 stone bridges.
Outside the wall, slope the grassy banks into the water. Keep the bank crests at Y = 0.10 m.
Keep the water at Y = −0.50 m. Retain the ripples, pale reflections and dark edges.
Only the `ch1` shader cuts the bed through the plain and foothills. Keep the shared terrain meshes intact.
The town omits 98 buildings at Sina, 9 at gate approaches and 203 along the canal.
The closest roof edge clears the water by 9.32 m.

Keep a narrow avenue behind the main gate. Keep spires clear of the view from Wall Meadow.
The approach bends east across the edge of the hill mesh.

The city generator uses a 79 × 79 grid with 12 m spacing and seed `306`. Offset the rows and columns to bend the streets.
Reserve every sixth column and every seventh row for avenues. Raise the streets toward the centre. Lower them near the canal in `ch1`.
In `ch1`, add pitched terracotta roofs to both inner and outer ring blocks. Continue the warm dirt road across the raised edge behind the gate.
In `extra1`, stone blocks rise 13.5 to 22 m with pitched roofs, stepped parapets, corner turrets and spires along the near city edge.
In `extra2`, dark concrete blocks rise 12 to 54 m with lean and tilted roof slabs inside 260 m.
In `extra3`, collapsed mossy blocks sit 0.8 to 16.3 m high with irregular spacing, multi-axis lean and base rubble.

| Chapter | Town buildings | Centroid XZ | Distance from (0, −700) | Town vertices | Town triangles |
|---|---|---|---|---|---|
| ch1 | 2878 | (0.70, −700.75) | 1.03 m | 135501 | 71896 |
| ch139 | 3656 | (−1.57, −700.55) | 1.66 m | 174649 | 90756 |
| extra1 | 3757 | (0.62, −683.87) | 16.14 m | 217717 | 118408 |
| extra2 | 3198 | (0.58, −700.91) | 1.08 m | 104793 | 59364 |
| extra3 | 3136 | (1.42, −700.10) | 1.42 m | 163137 | 88536 |

The full scatter starts with 102000 grass samples, 26000 flower samples and 1020 stones.
Reject flowers beyond 45 m. Keep about one flower in eight for the late sun.

### Memorial and siege hill

Draw grass tufts in both chapters. Remove paving, kerbs and street lamps.
One gravel drive starts at (0, ?6) and crosses the north slope to (0, ?70).
It widens from 5 to 7 m. The centre then curves through the gap in the groves to (0, ?232).
The route covers 247.62 m in plan. Sample the existing terrain directly for the road surface.
Blend the edges into grass and space the wheel ruts 1.70 m apart.
In `extra1`, open the fence on the north side. Park the cars along the shoulders.
In `extra2`, add cracks and loose rubble. Retain both military searchlights.

### War at night

Only `extra2` draws the bomber mesh. Six straight lanes carry eight X-47B aircraft each at Y = 91 to 110 m.
The two formations cross 1,800 m in 60 s at 30 m/s. The XZ directions use unit vectors from (±1, −0.27), (±1, −0.06) and (±1, 0.15).
Each airframe has 156 triangles, a span of 18.9 m and a length of 11.6 m.
Give the centre section a depth of 1.4 m. Add a raised inlet and a recessed exhaust.
Use a grey faceted shell with a darker underside, pointed tips and a shallow W at the rear.
Apply the WGSL markings `N3` to both tips and `NANY` and `505` to the centre panel.
Night Siege and Air Raid show only the flight formations and their falling bombs. Omit the former inset and its marker.
Each bomb has 180 triangles. A 2.4 m shell has a 0.32 m body diameter, an ogive nose and a tapered tail.
Add four tail fins, two mid-body strakes and a faint glow on the tail.
Each aircraft releases three bombs from its belly every 60 s. Releases within a group differ by 0.72 s.
Groups start 1.25 s apart. Each bomb follows a parabola at constant horizontal speed and falls at 9.81 m/s².
The shader sets the horizontal speed for each bomb to hit the same roof at 2 m intervals.
The impact produces a 0.42 s flash, eight sparks for 1.1 s and a rising smoke puff for 3.6 s.
The vertex shader uses the camera clock and fixed instance data for each aircraft and bird.

Each carrier has four axles and eight tyres with tread and hubs. Three tiers each hold two box pods with ribs, end hatches and rails.
Two hydraulic rams support the rack above a training cradle. Four outriggers brace the chassis.
The cab has narrow glazing, mirrors, a hatch and stowage. Fuel tanks and exhaust stacks flank the deck.
The front bumper carries tow hooks.

## Summit tree

Anchor the trunk at `(0, 22, 0)`. Flute the bark and widen the root collar.
Extend 15 roots across the ground. Split 23 primary limbs three times and add leaf sprays at their tips.
Normalize the highest leaf to 20 m. The vertex shader scales the tree to 18, 20, 20 and 26 m from `ch1` to `extra2`.
The separate `extra3` mesh reaches Y = 190 m, or 168 m above the hill. Eight tiers of boughs form the crown.
Scale the trunk, buttresses, bark, boughs and foliage to four times their v5 size.
Keep the arch and rim at their v5 size. The flared collar leaves a 6.60 m cut with a 6.41 m rise.
The paired roots leave 6.27 m clear at ground level. The inner rim rises 6.21 m.
A concave wall extends 4.3 m into the collar. The shade fades across the terrain at the threshold.
Fifteen roots follow the slope. Eight twisting ridges join the collar to the trunk.
Only `extra3` draws the 20 birds. They circle every 60 s at radii of 97.54 to 141.14 m.
Their mean heights range from 9.34 to 19.47 m above the crown. Vertical motion adds up to 0.42 m in either direction.
Each bird has a small body and two wing quads.
The wings beat every 0.5 s with a separate phase for each bird.
Apply only gentle wind sway to `extra3` foliage in the vertex shader so leaves do not stretch. Apply the same transform to the shadows.

## Light

Each row gives linear RGB triples. Azimuth starts at −Z and increases toward +X. Angles use degrees.
Lower fog density in `extra1`, `extra2` and `extra3` so the aligned valley town reads clearly behind the hill.

| Chapter | Azimuth / elevation | Key | Zenith | Horizon | Cloud | Fog | Ambient | Grass | Tint | Bloom / shafts / fog density / cloud gap / exposure |
|---|---|---|---|---|---|---|---|---|---|---|
| ch1 | -93/25 | 1.82/1.62/1.25 | 0.058/0.45/0.85 | 0.42/0.82/1.08 | 1.05/1.32/1.42 | 0.22/0.44/0.66 | 0.32/0.52/0.68 | 0.11/0.24/0.055 | 0.88/1.01/1.12 | 0.05/0.58/0.00115/0/0.258 |
| ch139 | 22/19 | 2.45/2.02/1.22 | 0.06/0.105/0.135 | 0.34/0.44/0.48 | 0.15/0.19/0.23 | 0.34/0.40/0.36 | 0.26/0.33/0.30 | 0.125/0.23/0.078 | 1.00/1.01/0.92 | 0.056/2.2/0.00088/0.16/0.48 |
| extra1 | 65/44 | 1.98/1.82/1.52 | 0.48/0.58/0.72 | 0.95/0.97/1.00 | 1.12/1.15/1.18 | 0.72/0.75/0.78 | 0.62/0.65/0.69 | 0.17/0.25/0.12 | 0.99/1.00/1.00 | 0.036/0.35/0.00058/0.04/1.06 |
| extra2 | -24/38 | 0.42/0.52/0.88 | 0.012/0.020/0.052 | 0.18/0.075/0.055 | 0.065/0.072/0.11 | 0.16/0.085/0.078 | 0.26/0.27/0.38 | 0.18/0.18/0.16 | 1.06/0.96/0.98 | 0.11/0.85/0.0014/0/0.38 |
| extra3 | 14/56 | 1.28/1.38/1.34 | 0.72/0.78/0.80 | 1.25/1.30/1.28 | 1.55/1.58/1.56 | 0.78/0.82/0.80 | 0.62/0.68/0.66 | 0.17/0.26/0.14 | 0.96/0.98/0.97 | 0.030/0.38/0.0011/0/1.08 |

Use a 1024 × 1024 detail map. The close shadow map covers 84 m around `(0, 29, 0)` in the first four chapters.
In `extra3`, use a 192 m span and 260 m depth around `(0, 106, 0)`.
Use 15.5% of the base fog density within 260 m of the trunk. Restore full density by 460 m.
The wide shadow map centres on `(0, 40, -610)`. It spans 2,240 m in `ch1` and 1,440 m in the other chapters.
Cloud noise fills a 128³ volume. A 4096 × 1024 panorama stores the light through the clouds.
Use the bloom gain from each chapter row during exploration. Render into RGBA16Float. Integrate shafts at half resolution. Use six levels of bloom, one ACES curve, gamma and triangular dither.

## Cameras

Each chapter defines six unique named views (30 total). View 1 is the hero framing. Free movement clamps XZ inside `[-900, 900] × [-1250, 260]` and Y inside `[0.56, 400]`. In `ch1`, the upper limit is 2,000 m.

### ch1 — To You, 2,000 Years From Now

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Wall Meadow | 17.5, 29.5, 27 | 2, 25, -180 |
| 2 | Flower Slope | 18, 26.5, 24 | -1, 26.5, -2 |
| 3 | Outer Gate | 37, 90, -81 | 34, 8, -161 |
| 4 | Wall Walk | 166, 134, -111 | 27, 11, -158 |
| 5 | Valley Aerial | -890, 2000, -350 | -370, 0, -100 |
| 6 | Canal Arches | -110, 54, -62 | -84.7, 5, -187 |

### ch139 — Toward the Tree on That Hill

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Late Sun | 8.8, 30.8, 29 | 2.5, 27.5, -140 |
| 2 | Trunk Valley | 12, 29.0, 15.5 | 0, 26, -10 |
| 3 | Town Crest | 16, 56, -195 | 0, 32, -680 |
| 4 | Market Roofs | 95, 72, -320 | -30, 36, -720 |
| 5 | Basin Aerial | 175, 185, 110 | 0, 30, -520 |
| 6 | Grove Edge | 74, 62, 56 | 8, 34, -120 |

### extra1 — The city remembers

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Memorial | 10, 28.5, 32 | -1, 28, -120 |
| 2 | Iron Fence | -19.8, 27.0, 13.6 | 1, 26, 0 |
| 3 | Vintage Cars | -20.0, 27.5, -22.0 | -2, 24.2, -12 |
| 4 | Stone Streets | 4, 68, -210 | 0, 34, -700 |
| 5 | City Aerial | 170, 180, 110 | 0, 32, -500 |
| 6 | Spire Overlook | 118, 79, 32 | −20, 34, −500 |

### extra2 — War at night

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Night Siege | 2, 25.5, 29 | -2, 30, -100 |
| 2 | Launchers | 14.5, 26.4, 21.5 | -1.5, 26.8, -6 |
| 3 | Air Raid | -24, 38, 24 | -14, 46, -140 |
| 4 | Burning City | 12, 68, -210 | -10, 36, -700 |
| 5 | Fire Aerial | 175, 185, 115 | 0, 34, -510 |
| 6 | Smoke Towers | -40, 58, 14 | 10, 29, -70 |

### extra3 — Ruins and the giant tree

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Giant Tree | 118, 86, 235 | 0, 99, 0 |
| 2 | Hollow Arch | 16, 28, 34 | 8, 25, 16 |
| 3 | Trunk Ascent | -54, 43, 35 | 0, 112, 0 |
| 4 | Lost Streets | -70, 74, -215 | 0, 28, -700 |
| 5 | Ruin Aerial | 212, 303, 60 | 0, 58, -100 |
| 6 | Crown Flight | 116, 183, 80 | 0, 148, 0 |

## Tours

Each chapter builds a closed 60-second spline through its six views at 10-second intervals (0, 10, 20, 30, 40 and 50 s).
All targets use monotone cubic Hermite interpolation to prevent overshoot.
Use the same interpolation for positions in `ch1` during the climb to Valley Aerial.
Use Catmull–Rom interpolation for positions in the other chapters.
The builder samples each tenth of a second (600 samples per chapter, 3000 total) and fails if any point breaks terrain or world-bound clearance.

| Seconds | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| 0 | Wall Meadow | Late Sun | Memorial | Night Siege | Giant Tree |
| 10 | Flower Slope | Trunk Valley | Iron Fence | Launchers | Hollow Arch |
| 20 | Outer Gate | Town Crest | Vintage Cars | Air Raid | Trunk Ascent |
| 30 | Wall Walk | Market Roofs | Stone Streets | Burning City | Lost Streets |
| 40 | Valley Aerial | Basin Aerial | City Aerial | Fire Aerial | Ruin Aerial |
| 50 | Canal Arches | Grove Edge | Spire Overlook | Smoke Towers | Crown Flight |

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
