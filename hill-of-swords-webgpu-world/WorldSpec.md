# Hill of Swords

The field marks the graves of the Band of the Falcon. Both seasons use the same cameras and hours.

## Reference and frame

The painting measures 1080 × 570 pixels. Pillow measured these regions from the original PNG.
The last column applies the sRGB transfer function to each mean.

| Region | Left, top, right, bottom | Mean sRGB bytes | Linear RGB |
| --- | --- | --- | --- |
| Upper sky | 0,0,1080,65 | 170.55,123.80,149.88 | .4049,.2008,.3044 |
| Cloud band | 0,65,1080,140 | 166.60,139.16,158.86 | .3844,.2588,.3460 |
| Middle slope | 0,160,1080,330 | 124.71,104.05,126.41 | .2041,.1386,.2101 |
| Sunlit crest | 390,150,520,205 | 216.90,126.02,109.70 | .6932,.2087,.1550 |
| Upper glow | 430,0,520,30 | 243.35,194.55,178.81 | .8992,.5429,.4497 |
| Foreground | 0,350,1080,570 | 38.00,66.51,98.93 | .0194,.0553,.1246 |
| Dark pommel | 480,330,513,350 | 27.84,40.05,66.96 | .0115,.0213,.0561 |

The brief used different crops. Its four estimates were 170/129/153, 164/123/138, 76/88/119 and 36/65/99.
The Dragon Slayer stands at 39.5% of the width. Its base sits near 24% of the height.
The glow sits above the crest. Three large hilts frame the lower edge.
Long shadows extend toward the viewer. In Summer, keep the grass green and gold under coral light.
Use the same 40.61° vertical field of view at each landscape pose. The painting has no lens data.

## Geometry and layers

1. Sample the signed vertical distance to a rolling plane on a 320 × 64 × 320 grid at 0.5 m intervals.
2. Add an elliptical bell around the summit and two lower shoulders. Lower the outer ground into a valley.
3. Add noise at several scales. Remove isolated solids. Build the surface with Surface Nets and retain signed distances in 4³ bricks.
4. Plant the Dragon Slayer at (−4.4, 0) in XZ. Remove both former props, their bases and their collision volumes.
5. Plant swords and spears from the blue hollow to the ridge. Vary tilt, bevels, grips, guards, broken edges and pommels.
6. Scatter grass, seed heads and stones in 16 × 16 cells. Reserve space for the cameras and the tour.
7. Draw distant ridges and a sky with moving bands of cloud. Add wind motion and airborne seeds.
8. Integrate shafts at half resolution. Filter by depth. Combine six bloom levels with the scene before tone mapping and dithering.

## The Dragon Slayer

The iron slab rises about 2.89 m above the ground, including the grip. Its maximum width is 0.70 m.
The shape follows the Wushimowan Studio 1/2 scale replica.
Cut notches into the slab at 0.84 m, 1.20 m, 1.335 m, 1.52 m, 2.03 m and the top corners.
The honed bevel takes the outer 12% of each half-width. The broad flat stays dark forged iron.
Shape a chisel point near the ground and a flat shoulder under the collar.
A rectangular collar block at the blade shoulder carries four parallel vertical grooves on each side of centre.
On its face sits a proud dark metal half-circle lock plate. The plate has a flat top edge, a recessed semicircular rim groove and a central vertical slot. A D-shaped ring lock hangs from the slot. Two rivets flank it.
A pale leather strip winds in a 5.2-turn diagonal spiral over the grip core. A hex block pommel with a chamfered cap tops the grip.
A tied pale leather band just under the pommel at the top of the handle feeds two smooth tapered tails with rounded ends. IDs 18 and 19 mark the wrap and the tails.
The tails carry a sway weight in `info.x` and per-tail phase in `info.y`. The weapon vertex shader pushes them along the wind vector (.82, .05, .57) with two low-frequency traveling harmonics.
Pose 3 frames the sword field. Pose 4 shows the iron close to the camera.
Five 512 × 512 procedural surface layers cover blade grind, cast iron, leather wrap, spear timber and Dragon Slayer pitted gunmetal with scratches.
The Dragon Slayer shader adds cross-blade slashes and height-varying maroon blood stains. The stains sit at the centre splotch, the lower-left smear and dabs, the right-edge streaks and the bottom edge.

## Light

Azimuth starts at −Z and increases toward +X. Elevation starts at the horizon. The table gives linear RGB before tone mapping.
The last two values control bloom and shafts. Night uses the moon as the directional light.

| Hour | Azimuth / elevation | Key | Zenith | Horizon | Cloud | Fog | Ambient | Grass | Steel | Bloom / shafts / extinction / gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Golden hour | −3° / 21.5° | 2.02,.72,.34 | .155,.132,.335 | .46,.34,.43 | .136,.112,.242 | .20,.165,.275 | .048,.124,.234 | .44,.44,.14 | .54,.62,.78 | .058 / .88 / .0065 / 1 |
| Dawn | 36° / 9° | 1.82,.92,.64 | .085,.165,.34 | .74,.44,.36 | .23,.16,.27 | .29,.26,.38 | .084,.118,.215 | .32,.50,.24 | .58,.66,.78 | .072 / .74 / .014 / .64 |
| Noon | 65° / 62° | 1.88,1.72,1.38 | .046,.21,.50 | .48,.72,.94 | .38,.52,.70 | .30,.46,.64 | .105,.165,.245 | .24,.45,.11 | .70,.74,.78 | .022 / .20 / .0045 / 0 |
| Dusk | −32° / 7° | 2.15,.44,.22 | .055,.034,.145 | .56,.155,.16 | .11,.040,.115 | .17,.088,.18 | .068,.054,.142 | .48,.26,.14 | .69,.48,.66 | .088 / .60 / .011 / .81 |
| Night | 17° / 12° | .16,.30,.64 | .0035,.0075,.028 | .024,.052,.106 | .010,.018,.054 | .018,.046,.100 | .022,.042,.084 | .16,.26,.42 | .46,.64,.92 | .046 / .30 / .008 / .2 |

The post pass scales linear HDR colour by 0.68 in Summer and 0.585 in Winter before tone mapping.
The four region means of the final Golden hour Summer pose 1 sit below the painting by design.
The light through the clouds varies with a mask on the XZ plane.
The mask weights are 1, 0.64, 0, 0.81 and 0.2.

The summit bell has radii 13.3 and 12.5 m. Its center is (−1, 0) in XZ.
Two shoulders at (−14, 3) and (13, −2) raise the sides by 1.23 m each.
Seed 934 controls the field weapons.
Seeds 402, 913 and 914 control grass, seed heads and stones. Seed 113 controls sound.
The generator checks the six poses and 600 samples along the tour for clearance.

## Season

Summer uses the table above. Winter raises the ground into drifts and hides grass and seeds in both render passes.
Use near-white snow with blue shadows. Apply snow to exposed facets, with broken deposits on blade faces.
Keep the direction and hue of each key. Soften the disc and widen the shadow filter.
Replace airborne seeds with wind-driven snow. Increase fog and reduce direct light.

The Winter palette uses linear RGB. The snow albedo starts at .88, .94, .99.
Scale the key by .74, .72 and .86 per channel. Scale bloom by .72, shafts by .52 and the cloud mask weight by .38.
Add .016 per metre to extinction. Apply the Winter exposure multiplier .86 in the post pass.
The shadow filter uses nine comparison samples for objects. Snow displacement ranges from .023 to .267 m.
Winter uses the local slope to soften the transition between sunlight and shade.
A 2048 × 2048 map darkens snow near the bases of weapons and exposed rocks.
High and Medium draw 22,000 flakes. Low draws 7,200.

| Hour | Zenith | Horizon | Cloud | Fog | Ambient |
| --- | --- | --- | --- | --- | --- |
| Golden hour | .24,.38,.58 | .80,.69,.68 | .36,.38,.50 | .44,.52,.68 | .305,.41,.64 |
| Dawn | .21,.33,.56 | .74,.64,.65 | .32,.34,.48 | .42,.48,.64 | .23,.34,.56 |
| Noon | .31,.55,.82 | .78,.88,.96 | .46,.60,.78 | .55,.70,.88 | .32,.46,.72 |
| Dusk | .12,.14,.31 | .60,.36,.41 | .22,.17,.32 | .30,.28,.44 | .15,.19,.38 |
| Night | .013,.030,.082 | .085,.14,.25 | .030,.054,.115 | .058,.105,.195 | .038,.072,.168 |

## Cameras

Use metres. Each row gives the eye and the target in XYZ order. Y points up.
The closed Catmull-Rom tour uses ten equally spaced keys. Each segment takes six seconds.

| Pose | Eye | Target |
| --- | --- | --- |
| 1 Hollow | 0,3.05,32 | 0,.42,0 |
| 2 West slope | −17,5,12 | −3,5,1 |
| 3 Sword field | 6.6,7.65,9.7 | −2.2,6.6,.25 |
| 4 Dragon Slayer | −3.8,7.65,5.15 | −4,7.68,0 |
| 5 Far ridge | 18,11,−14 | 0,5,4 |
| 6 Above the field | 4,18,26 | −1,4.85,6 |

| Second | Eye | Target |
| --- | --- | --- |
| 0 | Pose 1 | Pose 1 |
| 6 | 9,4,23 | 1,4,6 |
| 12 | 13,7,11 | 4,5,4 |
| 18 | 10,10,−3 | −3,6,1 |
| 24 | 2,12,−14 | −4,6,3 |
| 30 | −11,10,−10 | −3,6,1 |
| 36 | −9.7,8.7,4.6 | −4.4,7.4,0 |
| 42 | Pose 2 | Pose 2 |
| 48 | −15,9,22 | 0,4,6 |
| 54 | −7,7,29 | 0,4,3 |

## Sound and quality

Generate stereo wind, low gusts, air noise and distant bird calls.
Update gains at 10 Hz from speed, position and hour. Use a three-second convolution response.
High, Medium and Low keep all markers. Thin scatter by factors of 1, 2 and 4.
Use 4096, 2048 and 2048 shadow maps. Use 4, 4 and 1 samples per pixel and 34, 24 and 12 shaft samples.
