# Tianzi Mountain • 天子山

## Place and seasons

The scene represents Tianzi Mountain in Wulingyuan. The deck represents a viewpoint at about 1,262 m.
The local grid uses metres with Y up. The deck surface sits at Y = 100.
The scene compresses the distance between landmarks.

Summer starts on the first visit. The start menu, Esc menu and V key share one season setting.
The engine saves the selection in `tianziSeason`. A change updates the uniform buffer and rebuilds the sky and shadow maps for that season.
Both seasons use the same camera path, rock geometry, scatter positions and seeds.
The vertex shader hides some shrub crowns in Winter to expose their branches.
Wind moves flakes through a volume around the camera. Depth tests hide flakes behind surfaces.
The audio engine changes the wind and valley noise. It stops new bird calls in Winter.

## Reference samples and light

I sampled the supplied photographs and video frames in linear RGB.
I converted each sRGB pixel before I calculated the mean. The table gives normalized crop bounds as left, top, right and bottom.
The two warm samples include pixels with red above 0.42, red above 1.24 times green and green above 1.04 times blue in sRGB.
These samples include other warm objects. The values describe image colour. Surface reflectance remains an estimate.

| Reference | Crop or selection | R | G | B |
|---|---|---:|---:|---:|
| Hero horizon | 0, 0, 0.9, 0.09 | 0.752 | 0.921 | 0.862 |
| Hero cloud | 0.8, 0.3, 0.96, 0.52 | 0.748 | 0.892 | 0.884 |
| Yangjiajie foliage | 0.65, 0.77, 0.72, 0.97 | 0.065 | 0.101 | 0.015 |
| Autumn photograph | Warm pixels | 0.482 | 0.218 | 0.081 |
| Winter frame 3 | Warm pixels | 0.311 | 0.163 | 0.118 |
| Winter frame 3 horizon | 0, 0, 0.28, 0.15 | 0.540 | 0.733 | 0.794 |
| Winter frame 2 cloud | 0.04, 0.17, 0.18, 0.34 | 0.579 | 0.589 | 0.554 |

The sun angles approximate morning light. Azimuth increases from −Z towards +X.
I set relative sunlight and exposure from the reference colours. The images do not supply calibrated radiance or capture times.

| Shader input | Summer | Winter |
|---|---|---|
| Azimuth and elevation | 75°, 22° | 125°, 13° |
| Direct light | 2.39, 1.63, 1.04 | 0.88, 0.895, 0.87 |
| Zenith | 0.091, 0.233, 0.410 | 0.240, 0.340, 0.435 |
| Horizon | 0.752, 0.921, 0.862 | 0.540, 0.733, 0.794 |
| Diffuse sky | 0.243, 0.323, 0.390 | 0.390, 0.465, 0.540 |
| Sunlit mist | 0.748, 0.892, 0.884 | 0.579, 0.589, 0.554 |
| Mist shadow | 0.105, 0.203, 0.258 | 0.130, 0.182, 0.225 |
| Mist ceiling before noise | 56–69 m | 49–67 m |
| Exposure | 1.02 | 1.08 |

An analytic sky combines a Rayleigh phase term, a forward Mie lobe and a horizon gradient.
The sun lights the cloud edges. Density samples along the sun direction attenuate light inside high clouds.
The surface shader uses a roughness-dependent GGX lobe, Fresnel reflection, diffuse sky light and ground bounce.
A comparison sampler filters shadows. High and Medium average four bilinear comparisons. Low uses one.

Distance controls aerial extinction. The mist pass integrates density and shadow visibility up to the first surface.
Noise opens gaps in the mist and varies its upper edge. A bilateral filter preserves cliff edges. The final pass combines shafts, Karis bloom, an ACES curve and triangular dither.

## Surfaces and UV coordinates

* The rock shader projects noise onto three world planes. Squared normal components weight the projections.
  Warped bedding crosses joints and rain channels. Grain and cavities change the normal, occlusion and roughness.
  Moss favours damp shelves. Local cuts in the rings form undercuts. Broken stones collect on ledges.
* Plank coordinates follow the grain. Each board has its own offset. Knots bend the grain near their centres.
  Narrow gaps separate boards. Short braces connect the concrete base to the ridge. Painted steel posts carry a timber rail.
  Base plates, bolts and contact shadows mark the connections.
* Steel braces connect the tower legs. Sheaves support two cables. The cable mesh and cabin hangers use the same catenary sag.
  A minimum width keeps distant spans visible. Faceted glass reflects the sky above the cabin panels and doors.
* Snow uses the upward component of the surface normal. Noise and wind direction vary the cover near exposed edges.
  On rock, the snow mask starts at an upward normal component of 0.66. Vertical walls retain their base material.

## Terrain and landmarks

* A signed distance field combines capped elliptical masses along the ridge. Noise cuts the sides and leaves a level crest.
  Surface Nets extracts the connected rock. The Helong Observation Deck (贺龙公园) projects from the crest above the central valley.
* A railed path leads west towards the West Sea of Rocks (西海石林). Two open basins separate the rim from clusters of stone needles.
  Each pillar uses irregular rings. Their radii change with height and angle.
* Imperial Brush Peak (御笔峰) has a narrow left spire, a low foreground group, a split centre and a broader right summit.
  Mist hides the bases. Long ridges overlap behind the brush peaks.
* Fairy Scattered Flowers (仙女散花) stands east of the brushes. An offset shelf carries a cluster of shrubs beside the narrow crown.
* The Tianzi cable car (天子山索道) descends from the eastern rim. Two cables sag between towers.
  The scene represents a 2 km route with a 20-minute crossing.

## Distribution and time

Seed 607 controls plants along the rock edge below the deck. Seed 71 controls the outer ridges. Seed 1262 controls the pillar clusters.
Separate seeds control pine crowns, ledge shrubs and fractured stones. The tiers retain every first, second or fourth scatter candidate.
The generator excludes the six viewpoints and samples the tour every 0.25 s for clearance.
Birds circle above the rock in Summer. Wind moves the crowns and drives the cloud field.
Seed 113 controls ridge wind, the low wash below the rim, cable hum and occasional bird calls.
The audio graph updates at 10 Hz and uses a 3 s impulse response.

## Camera plan

The landscape lens uses a vertical half-angle tangent of 0.37. The hero view adapts the original crop to 16:9.
Each row pairs an eye with a target.

| POSES index | View | Eye | Target |
|---|---|---|---|
|0|Cloud sea|0,102,107|0,84.5,7|
|1|Imperial Brush Peak|46,86,7|−17,82,16|
|2|Helong deck|−21,101.65,116|0,99,105|
|3|West Sea of Rocks|−108,125,102|−265,66,−50|
|4|Fairy Scattered Flowers|97,93,51|108,86,14|
|5|Tianzi cable car|75,108,82|87,102,66|

FLY interpolates the eye and target on a closed 60 s Catmull-Rom spline. Knots follow at 6 s intervals.

```
  0 102 107     0 84.5  7
 41 111  87    19 87   -9
 74 114  51   106 88   14
128 105  -9   105 84   14
 63 100 -69    18 85  -15
 -7  98 -74   -15 84    5
-70 104 -24   -26 81   25
-108 125 102 -265 66  -50
-71 112 124   -48 88   14
-31 110 103   -12 90   32
```
