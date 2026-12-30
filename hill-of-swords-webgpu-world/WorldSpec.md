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

The iron slab rises about 2.85 m above the ground, including the grip. Its maximum width is 0.70 m.
Cut notches into both bevels. Shape a chisel point near the ground and an angular shoulder below the collar.
Use a dark central ridge, pitted iron faces, worn edges, a wrapped grip and a flared pommel.
Pose 3 frames the sword field. Pose 4 shows the iron close to the camera.

## Light

Azimuth starts at −Z and increases toward +X. Elevation starts at the horizon. The table gives linear RGB before tone mapping.
The last two values control bloom and shafts. Night uses the moon as the directional light.

| Hour | Azimuth / elevation | Key | Zenith | Horizon | Cloud | Fog | Ambient | Grass | Steel | Bloom / shafts |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Golden hour | −3° / 18° | 1.85,.78,.32 | .19,.092,.23 | .59,.32,.31 | .18,.075,.14 | .26,.19,.27 | .029,.064,.122 | .46,.48,.16 | .48,.60,.82 | .065 / 1 |
| Dawn | 36° / 9° | 1.32,.66,.52 | .079,.16,.33 | .74,.42,.32 | .24,.16,.26 | .32,.28,.39 | .074,.10,.16 | .32,.52,.27 | .56,.66,.79 | .082 / .8 |
| Noon | 65° / 62° | 1.42,1.32,1.08 | .05,.22,.5 | .52,.76,.96 | .42,.55,.72 | .36,.52,.69 | .16,.22,.29 | .28,.48,.105 | .69,.74,.77 | .028 / .28 |
| Dusk | −32° / 7° | 1.55,.28,.14 | .055,.032,.14 | .54,.135,.135 | .11,.035,.105 | .17,.081,.17 | .057,.038,.10 | .49,.27,.14 | .69,.45,.66 | .092 / .63 |
| Night | 17° / 12° | .16,.28,.56 | .004,.008,.028 | .027,.052,.102 | .012,.018,.055 | .021,.05,.102 | .014,.027,.057 | .21,.37,.45 | .41,.63,.96 | .053 / .36 |

The extinction coefficients in table order are 0.008, 0.017, 0.005, 0.012 and 0.009 per metre.
The exposure multipliers are 1, 1, 0.67, 1 and 1.1.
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
Scale the key by .64, bloom by .72, shafts by .55 and the cloud mask weight by .38.
Add .019 per metre to extinction. Keep the Summer exposure.
The shadow filter uses nine comparison samples for objects. Snow displacement ranges from .023 to .267 m.
Winter uses the local slope to soften the transition between sunlight and shade.
A 2048 × 2048 map darkens snow near the bases of weapons and exposed rocks.
High and Medium draw 22,000 flakes. Low draws 7,200.

| Hour | Zenith | Horizon | Cloud | Fog | Ambient |
| --- | --- | --- | --- | --- | --- |
| Golden hour | .29,.43,.63 | .86,.73,.69 | .43,.42,.52 | .57,.63,.74 | .39,.52,.71 |
| Dawn | .26,.38,.61 | .79,.69,.67 | .39,.39,.51 | .55,.59,.72 | .35,.46,.66 |
| Noon | .36,.61,.87 | .86,.94,1 | .54,.68,.85 | .68,.82,.97 | .56,.69,.86 |
| Dusk | .15,.17,.34 | .66,.38,.41 | .28,.19,.33 | .39,.34,.48 | .24,.28,.47 |
| Night | .016,.036,.09 | .11,.17,.28 | .04,.067,.13 | .08,.136,.23 | .065,.112,.21 |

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
