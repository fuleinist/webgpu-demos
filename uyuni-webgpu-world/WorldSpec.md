# Uyuni • The flooded salar

## Place and season

Source: luxuryproperties.ir, blog item 183. The figures below follow that article.

Salar de Uyuni is the world's largest salt flat. It lies in southwest Bolivia near the Chilean border.
The article gives an elevation of about 3,658 m above sea level and an area of about 12,000 km².
The flat remains from the prehistoric salt lake Lago Minchín. It supplies salt and lithium.

The rainy season lasts from December to April. Nearby lakes overflow and form a shallow lake up to 51 cm deep.
A thin layer of water reflects the sky and turns the flat into the largest mirror on Earth.

## Light and scale

Coordinates use metres. Y points up. The mirror rests at Y = 0, a few millimetres to centimetres above the crust.
The composition compresses distances between landmarks. It represents a rainy afternoon near sunset.
The sun points toward (0.19, 0.115, -0.975). Linear RGB values follow.

| Light or surface | R | G | B |
|---|---:|---:|---:|
| Sunlight | 2.6 | 1.36 | 0.62 |
| Upper sky | 0.036 | 0.135 | 0.34 |
| Horizon haze | 0.84 | 0.41 | 0.23 |
| Salt | 0.86 | 0.81 | 0.71 |
| Volcanic rock | 0.24 | 0.123 | 0.064 |
| Cactus | 0.086 | 0.14 | 0.042 |

## Terrain and landmarks

* The flooded plain reflects clouds and distant peaks. Wind bends the reflected light near the sun.
* In the shallows, warped hexagons form raised salt rims with cracks and granular edges.
  Salt cutters left conical heaps and a shelter of staggered salt blocks to the east.
* Isla Incahuasi (Inca House Island) rises west of centre. Overlapping ellipsoids form its volcanic spine.
  A warped noise field cuts ledges into the rock. Tall columnar Trichocereus cacti grow among the boulders.
* Radial ridges enclose the horizon. A broken summit and eroded flanks distinguish Tunupa volcano to the right of the sun.

## Distribution and time

Seed 71 controls the ridges. Seeds 402, 913 and 914 control cacti, boulders and scree.
Each tier keeps every first, second or fourth candidate outside the camera paths.
Seed 605 controls the salt works. Clouds drift slowly. Wind ripples move faster. Small birds cross the island.
Seed 113 drives the sound. Wind, lapping water, salt crunch and distant air change with speed, position and height.

## Camera plan

Each row pairs the eye with its target. The view keys start at one.

| POSES index | Name | Eye | Target |
|---|---|---|---|
|0|Sky mirror|0,1.65,110|-18,1.65,-25|
|1|Incahuasi|-22,2.1,-72|-44,10,-31|
|2|Salt works|63,1.65,5|77,2,29|
|3|Polygon shore|20,1.65,36|19,0,31|
|4|Tunupa|32,1.65,61|79,5,-52|
|5|Island flight|-99,49,52|-23,16,-34|

FLY uses a closed 60 s Catmull-Rom spline. Each row gives an eye and a target at six-second intervals.

```
0 1.65 110   -18 1.65 -25
43 3 78        79 2 30
60 5 20        81 2 30
47 12 -32     -28 5 -32
-14 6 -70     -42 9 -33
-73 18 -83    -46 8 -32
-110 32 -26   -40 5 -21
-99 49 52     -23 16 -34
-57 20 55     -36 6 -30
-29 5 89        0 3 -50
```
