# Skarv • The hanging valley

The world uses metres. Y points up. The inlet runs north along negative Z. Water rests at Y = 0.
A low key shines from the upper left, behind the west rim. Direction to the sun is (-0.52, 0.68, -0.52).
Linear RGB values are (2.1, 1.76, 1.32) for sunlight and (0.42, 0.57, 0.68) for haze.
Water uses (0.014, 0.071, 0.078). Spruce uses (0.037, 0.082, 0.049). Granite uses (0.19, 0.18, 0.16).

## Terrain and landmarks

* The tidal zone contains dark schist, boulder fans and moving mist along the waterline.
* A glacial trough cuts the forest belt. Ridged noise breaks the two steep walls into fluted buttresses.
* Terraces support pine stands. Fractured snow peaks rise above the tree line. Several ridges close the horizon.
* At Z = 0, timber portals at X = ±46 carry iron cables above a sagging cedar walkway.
  The deck rises from 14 m in the middle to 17.42 m at the portals. Two stone shoulders support the bridge.
* West falls at Z = -54 and east falls at Z = -107 descend in steps over rock shelves.
  Each cascade feeds a spray cloud and a patch of white water.

## Distribution and time

Seed 71 controls mountain relief. Seed 402 controls the conifers. Seeds 913 and 914 control the two rock layers.
Seed 605 controls the timber. Seed 88 controls the spray. Seed 143 controls birds.
The three scatter layers contain spruce, talus and large boulders.
Each tier retains every 1st, 2nd or 4th candidate. All tiers reserve the same tour corridor.
Clouds drift slowly. Tree tips and water waves move faster. Spray and falling sheets move fastest.
Four noise layers create wind, water, waterfall roar and timber creaks. Distance and speed change the mix.

## Camera plan

Each row gives the eye and target. Pose numbers start at one in the interface.

| POSES index | Name | Eye | Target |
|---|---|---|---|
|0|The crossing|19,24,62|-4,20,-23|
|1|Timber walk|-38,18.1,0|20,16,0|
|2|West cataract|21,13,-37|-46,26,-63|
|3|The narrows|-23,9,-71|35,23,-116|
|4|The sound|-10,7,54|1,15,-51|
|5|High pass|9,59,77|-6,19,-65|

FLY uses a closed 60 s Catmull-Rom spline. Each control point pairs an eye with a target.

```
9 59 77    -6 19 -65
19 24 62   -4 20 -23
-11 9 31    0 16 -51
13 10 -15  -37 23 -63
18 16 -51  -54 31 -66
-18 13 -81  39 24 -120
-21 23 -131 41 26 -98
1 34 -62   -6 20 -1
-19 28 -30 -12 15 4
-29 23 14   15 16 0
```
