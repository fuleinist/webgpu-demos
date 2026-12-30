# Tianzi Mountain • 天子山

## Place and season

Morning sun reaches the ridge above Wulingyuan after rain. The deck represents the viewpoint at about 1,262 m.
Local coordinates use metres with Y up. Deck height equals 100. The scene compresses the spacing of the landmarks.
The hero photograph guides the silhouettes and mist. The autumn photograph guides the season and the light on the sandstone.
The panorama, snow scene and Yangjiajie wall guide the distant ridges and the shape of the cliffs.

## Light and scale

Azimuth increases from −Z towards +X. The sun sits at 104° azimuth and 17° elevation.
The following values use linear RGB. The photo samples represent averages within dominant colour bins after conversion from sRGB.

| Sample or shader input | R | G | B |
|---|---:|---:|---:|
| Hero cloud sample | 0.664 | 0.850 | 0.846 |
| Hero shadow sample | 0.068 | 0.188 | 0.280 |
| Autumn sky sample | 0.304 | 0.381 | 0.675 |
| Sunlight | 2.45 | 1.48 | 0.71 |
| Zenith | 0.105 | 0.265 | 0.53 |
| Horizon | 0.91 | 1.03 | 0.98 |
| Silver mist | 0.69 | 0.88 | 0.94 |
| Sandstone | 0.32 | 0.245 | 0.175 |
| Pine | 0.047 | 0.115 | 0.046 |
| Autumn leaves | 0.54 | 0.245 | 0.035 |

Exponential haze cools distant surfaces. A second integral accumulates extinction and sunlight along each view ray to the first surface.
A drifting 3D noise field breaks the cloud ceiling between baselines at Y = 55 and Y = 69. Shadow samples attenuate sunlight inside the mist.
A bilateral filter uses depth to preserve the edges of the pillars. The horizon merges with the sky above the last ridge.

## Terrain and landmarks

* A signed distance field combines capped elliptical masses along the ridge. Noise cuts the sides and leaves a level crest.
  Surface Nets extracts the connected rock. The Helong Observation Deck (贺龙公园) projects from the crest above the central valley.
* A railed path leads west towards the West Sea of Rocks (西海石林). Two open basins separate the rim from clusters of stone needles.
  The terrain uses tapered, rounded boxes with a height cap for each pillar. A ring mesh adds joints, flutes and ledges around each core.
* Imperial Brush Peak (御笔峰) has a narrow left spire, a low foreground group, a split centre and a broader right summit.
  Mist hides the bases. Long ridges overlap behind the brush peaks.
* Fairy Scattered Flowers (仙女散花) stands east of the brushes. An offset shelf carries a basket of coloured plants beside the narrow crown.
* The Tianzi cable car (天子山索道) descends from the eastern rim. Two cables sag between towers.
  The scene represents a 2 km route with a 20-minute crossing.

## Distribution and time

Seed 71 controls the outer ridges. Seed 1262 controls the pillar clusters.
Separate seeds control pine crowns, ledge shrubs and fractured stones. The tiers retain every first, second or fourth scatter candidate.
The generator excludes the six viewpoints and samples the tour every 0.25 s for clearance.
Birds circle above the rock. Wind moves the crowns and drives the cloud field.
Seed 113 controls ridge wind, the low wash below the rim, cable hum and occasional bird calls.
The audio graph updates at 10 Hz and uses a 3 s impulse response.

## Camera plan

The landscape lens uses a vertical half-angle tangent of 0.37. The hero view adapts the original crop to 16:9.
Each row pairs an eye with a target.

| POSES index | View | Eye | Target |
|---|---|---|---|
|0|Cloud sea|0,102,107|0,84.5,7|
|1|Imperial Brush Peak|46,82,9|−20,86,22|
|2|Helong deck|−21,101.65,116|0,99,105|
|3|West Sea of Rocks|−108,107,102|−265,80,−50|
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
