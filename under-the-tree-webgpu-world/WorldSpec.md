# Under the Tree

Five chapters share one hill, one summit tree and the valley. One metre equals one world unit. Y points up.
Each chapter has six unique views and its own 60-second tour. Omit people. Omit aircraft markings.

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
Use `ref12` for the main gate and `ref13` for the canal. Use `ref17` for the wall radii.
Use `ref18` for Trost and `ref19` for the roof density and roads.
The landscape field of view starts at 40.61° vertically. The sources give no lens data.
In `ch1`, increase it gradually to 49.88° between heights of 240 m and 840 m.

### Rendered palette baseline

The source table describes the reference art. The approved renders give the following mean RGB values for the same four bands.
The table records historical colour targets. Compare the v13 Scene 1 cover with its v12 JPEG in `../.tmp/snapshot_v13/screenshots/`.
The mean of each RGB channel must stay within one unit across the whole image.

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
9. Distribute 42 smoke and fire sources across Trost and the inner strip in `extra2`.
10. Keep building ruins, lintels, fallen roof beams, moss, ivy, rubble and conifers for `extra3`. Omit aircraft, fires and smoke.

### Local layout in metres

The hill summit stays at (0, 22, 0). The centre of the Trost arc lies at (34, −416) in XZ.
The road and canal run toward positive Z from Wall Rose.

| Wall | Canon radius | Local position | Height | Openings | Gap toward the exterior |
|---|---|---|---|---|---|
| Sina | 250 km | Outside the scene | — | None in view | 130 km to Rose |
| Rose | 380 km | Z = −536, X from −2616 to 2684 | 50 m | One road gate and twin arches | 100 km to Maria |
| Trost | Local | U plan: 120 m parallel legs, 240 m semicircle and 18 m fillets | 43 m | One road gate and twin arches | 360 m from Rose at the tip |
| Maria | 480 km | Z = 7464 | 50 m | None in view | 8 km from Rose represents 100 km |

Rose follows a straight line through the gate. The 5.3 km section ends in haze.
The model uses 8% of the canon distance to Maria. The other local distances use one metre per world unit.
Maria appears as a silhouette through the southern pass. Sina has no mesh.
The shared valley extends 8,200 m on either side of (0, −700).
Three ridges start at radii of 2,200, 2,380 and 2,560 m from that point.
The ridges have no props. Only `ch1` lowers the pass and clears trees along the canal and at Trost.

### District and gate approach

The semicircle centre lies 120 m toward the hill from Rose at (34, −416).
Two parallel legs run from Z = −536 to Z = −416 at X = −206 and X = 274 m.
An 18 m quarter-round fillet turns each leg outward to meet Rose at X = −224 and X = 292 m.
Both the mouth and the widest section span 480 m.
Rose has 295 panels. Trost has 41 semicircle panels, 12 leg panels, 12 fillet panels and two straight flanks at the gate.
The nearest wall vertex lies 171.85 m from the origin. Buttresses support a 6.4 m walk with battlements.
The road gates at (34, −536) and (34, −176) each have a 9 × 15 m opening.
Both gates use the same oak leaves, iron straps, portcullis, lintel, keystone, roofed wings and guardhouse.
The tree stands 177.39 m from the district centre line and 536 m from Rose.
The 70 m hill radius leaves 102.69 m of open ground after the 4.7 m projection of the wall cap.
The windmills stand at (−6, −144) and (74, −144).
Six houses on each side flank the road, 9.5 to 23.5 m beyond the gate.
Scene 1 contains no cars.

### Canal and streets

The canal follows X = −96 from Z = −2200 to 7464. It crosses both walls through twin arches.
Water spans 30 m at Y = −0.50 m. The stone banks measure 3.5 m across at Y = −0.40 m.
Four bridges span the water at Z = −482, −410, −340 and −270. Each has three arches and an 8 m deck.
The nearest eaves clear the water by 7.09 m.

Trost contains 943 houses on a 9 × 10 m grid across a 148,078 m² U footprint. Two diagonal avenues cross near the plaza.
The ring road has a radius of 104 m around (34, −416).
The two diagonals follow X = 34 ± 1.1 × (Z + 376).
The district arches cross the canal at Z = −214.26 m.
The keep stands at (66, −376) on a 32 × 26 m main block. Four corner towers surround a 78 m central spire.
Behind Rose, 8,010 houses occupy a strip about 3 km wide and 760 m deep.
The streets rise to 72 m and fade into haze.
The renderer tests blocks against the camera frustum. Only `ch1` omits district roofs behind the wall in low meadow views.
The shadow passes include every block.

### Shared city plan

All five chapters use the same 8,953 foundations, street elevations and gaps between blocks.
Foundation centres span X from −1458.5 to 1526.5 m and Z from −1287 to −196 m.
The district occupies the positive Z side of the line at Z = −536 m.
The inner grid extends to Z = −1296 m. The grid leaves a street every 12 columns and every nine rows.
Only `ch1` draws fortifications, gates, a guardhouse, the wall walk and the distant band.
Only `ch1` cuts the canal into the ground and levels the surrounding terrain.
The other chapters leave the canal corridor dry and free of houses. This preserves the two banks and the gaps at the four crossings.

The `geo.mjs` check measures each foundation once. It includes upper floors, turrets and rubble in the building limits.
The area describes the bounding rectangle. The gap measures the shortest distance from the origin to a vertex on city streets or buildings.
The check excludes the exterior hamlet, canal, walls and hill props from the city.

| Chapter | Hill XZ at Y = 22 m | Tree XZ | Lots | Mean XZ | X limits | Z limits | Box m² | Gap m | Walls |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ch1 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1465.93, 1533.89 | -1294.46, -191.05 | 3310029 | 177.40 | Yes |
| ch139 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1465.93, 1533.89 | -1294.46, -191.05 | 3310029 | 177.40 | No |
| extra1 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1465.71, 1533.67 | -1294.24, -189.47 | 3313626 | 177.40 | No |
| extra2 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1466.68, 1535.01 | -1294.04, -191.33 | 3309977 | 177.40 | No |
| extra3 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1470.99, 1538.9 | -1299.26, -190.07 | 3338570 | 177.40 | No |

The keep stands at the same plaza in the three intact cities. Its ruins occupy that site in the last two chapters.
In `ch139`, haze softens the tiled roofs, chimneys and spires.
In `extra1`, stone buildings rise 13.5 to 22 m. The buildings feature pitched roofs, stepped parapets, flat-faceted octagonal corner turrets and spires.
In `extra2`, damaged blocks rise 12 to 54 m. Towers lean and roof slabs tilt.
In `extra3`, moss covers leaning ruins and rubble. The blocks rise 0.8 to 16.3 m.

The full scatter starts with 102000 grass samples, 26000 flower samples and 1020 stones.
Reject flowers beyond 45 m. Keep about one flower in eight for the late sun.

### Memorial and siege hill

Draw grass tufts in both chapters. Remove paving, kerbs and street lamps.
One gravel drive starts at (0, −6) and crosses the north slope to (0, −70).
It widens from 5 to 7 m. The centre then curves through the gap in the groves to (0, −232).
The route covers 247.62 m in plan. Sample the existing terrain directly for the road surface.
Blend the edges into grass and space the wheel ruts 1.70 m apart.
In `extra1`, open the fence on the north side. Park the cars along the shoulders and align them with the terrain slope.
In `extra2`, add cracks and loose rubble. Keep both military searchlights and set each outrigger pad and tripod leg on the local terrain.

### Ruin ground and drive

In `extra3`, the plain, hill, streets and ruin tops share one stone material.
World XZ coordinates control the grey and dirt tones, moss, cracks and spall.
The shader uses the same 0.46 light factor on both sides of the city edge.
The hollow retains its local shadow.

All three extras use the same centreline and full width in metres.

```text
X(Z) = 0.21 Z smoothstep(68,110,−Z) (1 − smoothstep(176,232,−Z))
W(Z) = 5 + 2 smoothstep(6,70,−Z)
```

The drive starts on the street at Z = −232 m. It crosses the floor edge at (−35.63, −186.32).
It ends at Z = −6 m near the tree. Its length in plan is 247.62 m.
In `extra3`, stagger the cracked slabs. Add moss in the joints and stone chips along the worn edges.
Keep tufts, tree trunks and large debris clear of the drive.

### War at night

Only `extra2` draws the bomber mesh. Six straight lanes carry eight X-47B aircraft each at Y = 91 to 110 m.
The two formations cross 1,800 m in 60 s at 30 m/s. The XZ directions use unit vectors from (±1, −0.27), (±1, −0.06) and (±1, 0.15).
Each airframe has 156 triangles, a span of 18.9 m and a length of 11.6 m.
Give the centre section a depth of 1.4 m. Add a raised inlet and a recessed exhaust.
Use black on all aircraft parts. Keep the pointed tips and the shallow W at the rear.
The shader varies the linear RGB base (0.018, 0.018, 0.020) with the surface normal.
Reserve IDs 15 and 16 for the bomb casing and tail. Omit all wing decals.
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
Both carriers point their cabs and launcher racks toward the burning city centre at (0, −400).
The left carrier at (−8.8, 22, −5.6) uses yaw −1.55 rad, and the right carrier at (8.2, 22, −8.8) uses yaw +1.55 rad.

## Summit tree

Anchor the trunk at `(0, 22, 0)`. Flute the bark and widen the root collar.
Extend 15 roots across the ground. Split 23 primary limbs three times and add leaf sprays at their tips.
Normalize the highest leaf to 20 m. The vertex shader scales the tree to 18, 23, 23 and 26 m from `ch1` to `extra2`.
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

### Surface coordinates in Round 7

The 23 main branches of the smaller tree share a ring at each bend.
Near the trunk, the normals follow its lobes. The blend starts 0.05 m beyond the local radius and ends at 0.63 m.
These distances apply before the chapter scale.

The district wall walk uses arc length along the semicircle and fillets, Z distance along the straight legs and wall thickness across each section. The straight Rose walk uses two horizontal axes.
Each spire face has a constant normal that includes the slope. The tiles follow that face up to its ridge.
Horizontal caps use both horizontal coordinates. Tilted stone in the ruins uses two perpendicular axes in its own plane.
The shader blends three projections for grain on the broken slabs in the last two chapters.

In `extra2` and `extra3`, each leaning tower has a grid on each side.
Intact town walls use the same fitted bay grid, so no window column is cut at a building corner.
Each bridge ramp ends flush with the bank coping at Y = -0.09 m.
The builder rounds the width × 0.56 and the length × 0.42 to whole columns and rows.
The negative vertex tag stores the column and the dominant axis with its sign.
Two bytes retain the other normal components. The third byte stores the row.
The vertex shader restores the unit normal and material 16. The vertex size stays at 16 bytes.

### Close materials

The shader blends cylindrical and planar bark samples between radii of 4.75 and 7.25 m.
Both samples have equal weight at 6 m. The shader keeps the ground roots and beams on the planar projection.
The giant tree uses four times those radii. At the flare, narrow fibres and grooves replace the outlines of polygonal cells.
The vertex shader adjusts the trunk and branch normals for the height and width of each smaller tree.

For bark detail, metal and foliage on the foothills, the shader blends three projections in world coordinates.
The fourth power of each normal component sets its relative weight. This limits stretch on slopes and on vehicle roofs.
The foliage uses 0.24, 0.52 and 1.35 repeats per metre. Fine detail fades between 6 and 32 m.
In `extra2`, the fire sprites vary in depth, base height, colour and alpha. Moonlit crowns carry a cool tint and a rim light.

In `extra1`, the hedge follows a 12.6 m radius. Each section has a variable core and 36 folded leaves.
In `extra3`, three vines per pier carry alternating leaves. The generator varies the spacing and length of each strand.
Both chapters use deterministic hashes to place the leaves during construction.

## Light

Each row gives linear RGB triples. Azimuth starts at −Z and increases toward +X. Angles use degrees.
Lower fog density in `extra1`, `extra2` and `extra3` so the aligned valley town reads clearly behind the hill.

| Chapter | Azimuth / elevation | Key | Zenith | Horizon | Cloud | Fog | Ambient | Grass | Tint | Bloom / shafts / fog density / cloud gap / exposure |
|---|---|---|---|---|---|---|---|---|---|---|
| ch1 | -111/32 | 1.82/1.62/1.25 | 0.058/0.45/0.85 | 0.42/0.82/1.08 | 1.05/1.32/1.42 | 0.22/0.44/0.66 | 0.32/0.52/0.68 | 0.11/0.24/0.055 | 0.88/1.01/1.12 | 0.05/0.58/0.00115/0/0.210 |
| ch139 | 22/19 | 2.45/2.02/1.22 | 0.06/0.105/0.135 | 0.34/0.44/0.48 | 0.15/0.19/0.23 | 0.34/0.40/0.36 | 0.26/0.33/0.30 | 0.125/0.23/0.078 | 1.00/1.01/0.92 | 0.056/2.2/0.00088/0.16/0.48 |
| extra1 | 65/44 | 1.98/1.82/1.52 | 0.48/0.58/0.72 | 0.95/0.97/1.00 | 1.12/1.15/1.18 | 0.72/0.75/0.78 | 0.62/0.65/0.69 | 0.17/0.25/0.12 | 0.99/1.00/1.00 | 0.036/0.35/0.00058/0.04/1.06 |
| extra2 | -24/38 | 0.42/0.52/0.88 | 0.012/0.020/0.052 | 0.18/0.075/0.055 | 0.065/0.072/0.11 | 0.16/0.085/0.078 | 0.26/0.27/0.38 | 0.18/0.18/0.16 | 1.06/0.96/0.98 | 0.11/0.85/0.0014/0/0.38 |
| extra3 | 14/56 | 1.28/1.38/1.34 | 0.72/0.78/0.80 | 1.25/1.30/1.28 | 1.55/1.58/1.56 | 0.78/0.82/0.80 | 0.62/0.68/0.66 | 0.17/0.26/0.14 | 0.96/0.98/0.97 | 0.030/0.38/0.0011/0/1.08 |

Use a 1024 × 1024 detail map. The close shadow map covers 84 m around `(0, 29, 0)` in the first four chapters.
In `extra3`, use a 192 m span and 260 m depth around `(0, 106, 0)`.
Use 15.5% of the base fog density within 260 m of the trunk. Restore full density by 460 m.
The wide shadow map centres on `(0, 40, -610)`. It spans 2,240 m in `ch1` and 1,440 m in the other chapters. High and Medium tiers filter it with four rotated taps.
Cloud noise fills a 128³ volume. A 4096 × 1024 panorama stores the light through the clouds.
Each chapter rotates and offsets the cloud sample coordinates so cloud patterns differ across states.
Smooth radial horizon haze blends the distant plain, canal and ridges into the sky colour.
Use the bloom gain from each chapter row during exploration. Render into RGBA16Float. Integrate shafts at half resolution. Use six levels of bloom, one ACES curve, gamma and triangular dither.

## Cameras

Each chapter defines six unique named views (30 total). View 1 is the hero framing. Free movement clamps XZ inside `[-900, 900] × [-1250, 260]` and Y inside `[0.56, 450]`. In `ch1`, the upper limit is 2,000 m.

### ch1 — To You, 2,000 Years From Now

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Wall Meadow | 17, 31, 29 | 7, 24, -180 |
| 2 | Flower Slope | 18, 26.5, 24 | -1, 26.5, -2 |
| 3 | Outer Gate | 46, 22, -66 | 34, 10, -172 |
| 4 | Trost Overlook | -216, 487, 35 | 26, 2, -379 |
| 5 | Valley Aerial | 142, 504, -1195 | 0, 105, -165 |
| 6 | Canal Arches | -88, 29, -396 | -96, 9, -524 |

### ch139 — Toward the Tree on That Hill

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Late Sun | 8.8, 30.8, 29 | 2.5, 27.5, -140 |
| 2 | Trunk Valley | 12, 29, 15.5 | 0, 26, -10 |
| 3 | Town Crest | 16, 56, -195 | 66, 22, -376 |
| 4 | Market Roofs | 116, 83, -312 | -96, 12, -482 |
| 5 | Basin Aerial | 98, 425, 166 | 34, 8, -435 |
| 6 | Grove Edge | 74, 62, 56 | 8, 34, -120 |

### extra1 — The city remembers

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Memorial | 10, 28.5, 32 | -1, 28, -120 |
| 2 | Iron Fence | -19.8, 27, 13.6 | 1, 26, 0 |
| 3 | Vintage Cars | -20, 27.5, -22 | -2, 24.2, -12 |
| 4 | Stone Streets | 4, 68, -210 | 66, 19, -376 |
| 5 | City Aerial | 128, 425, 165 | 34, 10, -436 |
| 6 | Spire Overlook | 118, 79, 32 | 66, 36, -376 |

### extra2 — War at night

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Night Siege | 2, 25.5, 29 | -2, 30, -100 |
| 2 | Launchers | 14.5, 26.4, 21.5 | -1.5, 26.8, -6 |
| 3 | Air Raid | -24, 38, 24 | -14, 46, -140 |
| 4 | Burning City | 12, 68, -210 | 66, 24, -376 |
| 5 | Fire Aerial | 98, 425, 166 | 34, 16, -427 |
| 6 | Smoke Towers | -40, 58, 14 | 10, 29, -70 |

### extra3 — Ruins and the giant tree

| Key | Label | Eye XYZ | Target XYZ |
|---|---|---|---|
| 1 | Giant Tree | 118, 86, 235 | 0, 99, 0 |
| 2 | Hollow Arch | 16, 28, 34 | 0, 22, -2 |
| 3 | Trunk Ascent | -54, 43, 35 | 0, 112, 0 |
| 4 | Lost Streets | -70, 74, -215 | 66, 9, -376 |
| 5 | Ruin Aerial | 150, 425, 150 | 34, 6, -428 |
| 6 | Crown Flight | 116, 183, 80 | 0, 148, 0 |

## Tours

Each chapter builds a closed 60-second spline through its six views at 10-second intervals (0, 10, 20, 30, 40 and 50 s).
Round 6 keeps the eye path and all 30 fixed sightlines.
In `ch1`, use monotone cubic Hermite interpolation for position, yaw and pitch.
Use the shorter yaw arc between views. Set the yaw rate to zero at Valley Aerial.
Tilt down by an extra 0.54 radians at 35 seconds and 0.72 radians at 45 seconds to keep the roofs in view.
Each tilt follows a squared sine curve with zero slope at both ends.
The return from Canal Arches adds up to 42 m of lift to clear the district wall and tree.
In the other chapters, use Catmull–Rom interpolation for X and Z.
Use monotone cubic Hermite interpolation for height and target coordinates.
Hollow Arch doubles the distance to the target along the same sightline. This slows the turn near the trunk.
Each later tour reaches its aerial view at 425 m after 40 seconds. Haze decreases with camera height.
The builder samples each tenth of a second (600 samples per chapter, 3000 total) and fails if any point breaks terrain or world-bound clearance.

| Seconds | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| 0 | Wall Meadow | Late Sun | Memorial | Night Siege | Giant Tree |
| 10 | Flower Slope | Trunk Valley | Iron Fence | Launchers | Hollow Arch |
| 20 | Outer Gate | Town Crest | Vintage Cars | Air Raid | Trunk Ascent |
| 30 | Trost Overlook | Market Roofs | Stone Streets | Burning City | Lost Streets |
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

## SHA-256 for v15

| Page | SHA-256 |
| --- | --- |
| `index.html` | `6a76bf6f0944e00a3be83e8d63e1bec729c31b897248213d907c86f4f81fd741` |
| `dev.html` | `c36840eac8b72d41d0048273d96c6e4734ac9b4c7a68ca5d427f140f09bf6b0b` |
| `readable.html` | `7be90878de46aca61b99209f4f4e3a63b8905e547b273acdb0479baaacd1e3a2` |
