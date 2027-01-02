# Under the Tree

![The summit tree, the wall and the city](screenshots/pose_1.jpg)

One tree marks five chapters in the history of the town below the hill.
The scene draws on *Attack on Titan*. It contains no people.

Open [index.html](index.html) in a browser with WebGPU. Select **Explore the hill**.
The page generates the terrain, buildings, plants, skies and sound locally. It works offline.

## Chapters

Select a chapter in the start menu or press **Esc** during exploration. The scene changes immediately.
Press **C** for the next chapter or **X** for the previous chapter.
Each chapter has six unique views and its own 60-second tour.
The hill and tree stay at XZ `(0, 0)`. All five chapters use the same 8,953 lots.
The summit tree grows across the five chapters. It measures 18 m in `ch1`, 23 m in `ch139`, 23 m in `extra1`, 26 m in `extra2` and 168 m in `extra3`.
When the camera sits at the active view position, a chapter switch moves it to the matching view in the new chapter. Elsewhere, the camera stays in place.

| Chapter | Scene | Hero view | Capture at view 1 |
|---|---|---|---|
| [To You, 2,000 Years From Now](index.html?chapter=ch1) | Blue flowers, Trost, Wall Rose and a canal | Wall Meadow | [Day](screenshots/chapter-ch1.jpg) |
| [Toward the Tree on That Hill](index.html?chapter=ch139) | Late sun over the valley town | Late Sun | [Afternoon](screenshots/chapter-ch139.jpg) |
| [Extra 1 · The city remembers](index.html?chapter=extra1) | Iron fence, vintage cars and a gravel drive through grass | Memorial | [Memorial](screenshots/chapter-extra1.jpg) |
| [Extra 2 · War at night](index.html?chapter=extra2) | Black X-47B aircraft drop 3D bombs beyond two eight-wheel launchers that face the burning city | Night Siege | [Night](screenshots/chapter-extra2.jpg) |
| [Extra 3 · Ruins and the giant tree](index.html?chapter=extra3) | A broken stone drive leads from the ruins to a 168 m tree | Giant Tree | [Ruins](screenshots/chapter-extra3.jpg) |

In Extra 1 and Extra 2, one gravel drive crosses the grassy hill. Both scenes omit street lamps and paving.
Select **Vintage Cars** or **Smoke Towers** to see the drive.
**Night Siege** and **Air Raid** show the aircraft and falling bombs in the sky. The upper right corner has no inset.
The black wings have no markings. The bomb tails retain their glow.
The night fire line varies in depth. Moonlit foothill crowns carry a cool tint.
Extra 3 uses one grey stone and moss palette across the city and plain.
Cracked slabs follow the same 247.62 m drive as the gravel in Extras 1 and 2.
The 5 to 7 m drive crosses the city edge at XZ `(−35.63, −186.32)`.
In Extra 3, **Hollow Arch** frames the 6.27 m wide opening. **Trunk Ascent** looks up the trunk.
**Crown Flight** shows the upper branches and birds.

The first visit starts at `ch1`. The page saves your choice in `localStorage` under `underTreeChapter`.
A valid URL such as `index.html?chapter=extra2` overrides the saved choice on load.
You can still change chapters during the visit. The override protects your saved choice.
Remove the parameter to restore it.

## Surface detail in Round 7

Select **Iron Fence** or **Trunk Valley** to see how the bark follows the first bend of each large branch.
In **Burning City** and **Lost Streets**, the windows lean with the towers. Each face ends at a complete bay.
In **Trost Overlook**, paving follows the curved wall. Each spire has a separate tile grid on each face.

## Tours in Round 6

Press **F** to start the 60-second tour. The camera reaches views 4, 5 and 6 at 30, 40 and 50 seconds.
In **Trost Overlook**, the camera turns across the roofs. It pauses the turn at **Valley Aerial** before it descends to **Canal Arches**.
In Extra 3, the camera keeps the hollow in view longer as it starts **Trunk Ascent**.
The changes preserve all 30 fixed views.
During active tours (`F`), the camera smoothly banks into turns and widens FOV slightly during fast sweeps, returning to level framing on fixed views and walking.
Across the hilltop chapters, `ch1` adds a tied firewood bundle and rustic timber bench near the south-east roots, `ch139` and `extra1` add an arched granite headstone with a wind-animated crimson scarf, and all daylight chapters (`ch1`, `ch139`, `extra1`) add soaring 28-bird flocks and gentle drifting sunlit petals and pollen motes.

## Close views in Round 5

Select **Trunk Valley** to see the bark change from the trunk to the outer branches.
In **Outer Gate**, the foreground trees keep their leaf texture across sloping faces.
In **Iron Fence**, small leaves break the outline of the hedges.
**Vintage Cars** and **Launchers** show the paint and metal grain on horizontal and vertical panels.
In **Hollow Arch**, long fibres follow the root collar. Folds catch the light on the ivy to the right.

## One city across five chapters

Press **5** in a later chapter to see the city from above.
Trost forms a U plan around XZ `(34, −416)`, 120 m from Wall Rose.
Two straight parallel legs run from Z = −536 to Z = −416 at X = −206 and X = 274 m.
A 240 m semicircle joins the legs through the outer gate at XZ `(34, −176)`.
An 18 m quarter-round fillet turns each leg outward into Wall Rose at X = −224 and X = 292 m.
Both the mouth and the widest section span 480 m.
Two diagonal avenues cross a ring road near the plaza. The keep or its ruins stand at `(66, -376)`.
The inner grid contains 8,010 lots beyond the 943 lots in Trost.
The same foundations span X from −1458.5 to 1526.5 m and Z from −1287 to −196 m.
Roofs and debris account for the small differences in building limits below.

Only Scene 1 has fortifications, gates, bridges and an open canal.
The other chapters leave a dry corridor at X = −96 m. This preserves the streets on both banks.
The table measures building limits in metres. The gap starts at the tree and ends at the nearest city vertex.

| Chapter | Hill XZ at Y = 22 m | Tree XZ | Lots | Mean XZ | X limits | Z limits | Box m² | Gap m | Walls |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ch1 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1465.93, 1533.89 | -1294.46, -191.05 | 3310029 | 177.40 | Yes |
| ch139 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1465.93, 1533.89 | -1294.46, -191.05 | 3310029 | 177.40 | No |
| extra1 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1465.71, 1533.67 | -1294.24, -189.47 | 3313626 | 177.40 | No |
| extra2 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1466.68, 1535.01 | -1294.04, -191.33 | 3309977 | 177.40 | No |
| extra3 | 0,0 | 0,0 | 8953 | 38.14,-860.09 | -1470.99, 1538.9 | -1299.26, -190.07 | 3338570 | 177.40 | No |

## Controls

| Input | Action |
|---|---|
| Mouse or right touch area | Look around |
| WASD or left touch area | Move |
| Q / E or Space | Descend / ascend |
| Left Shift | Move faster |
| 1–6 | Select a view for the active chapter |
| F or Tour | Start or stop the active chapter 60-second tour |
| G or Tune | Open or close the painterly style Tune drawer (releases pointer lock on desktop) |
| C / X | Select the next or previous chapter |
| M or Sound | Mute or restore sound |
| H | Show the chapter, view label, position and frame time |
| Esc or Menu | Pause and change settings |

Use the menu to select a view on a touch screen. The view list updates when you change chapter.
Each chapter now opens with per-chapter painterly cel-lighting, spherical summit-tree canopy normals, and sculptural cumulus cloud defaults (stronger in daylight chapters, subtle in night war `extra2`). Open **Tune** (`G` on desktop, **Tune** on touch) to adjust `Cel Ramp`, `Softness`, `Shadow Lift`, and `Cloud Crisp` live, apply the **Ghibli** preset, **Reset** to the chapter default, or **Copy JSON**.
The page selects High, Medium or Low from device memory and pointer type.
A manual quality change reloads the page. A failed load can reduce quality on the next visit.

## Views for ch1

**Wall Meadow** frames the tree and blue flowers above the road to Trost.
The district wall centreline lies 177.39 m from the tree. Wall Rose crosses the valley 536 m from the tree.

| Wall | Canon radius | What Scene 1 shows |
|---|---|---|
| Sina | 250 km | Outside the scene, 130 km inside Rose |
| Rose | 380 km | A straight section 5.3 km long and 50 m high |
| Maria | 480 km | A 50 m band on the horizon, 8 km from Rose for a 100 km gap |

Select **Outer Gate** to see the oak doors between the two windmills.
Twelve houses flank the approach outside the wall.
Both road gates have 9 × 15 m openings, iron grilles and guardhouses.

Select **Trost Overlook** to see the U-shaped district and both rounded fillets on Wall Rose.
A 43 m wall encloses 943 houses with terracotta roofs.
Diagonal avenues and a ring road surround the plaza and its 78 m keep.
Four stone bridges cross the 30 m canal. Each bridge has three arches.
The water surface lies at Y = −0.50 m. The banks rise 0.10 m above the water.

**Valley Aerial** looks from the inner city across Rose, Trost and the hill toward Maria.
**Canal Arches** looks along the water toward the twin openings in Rose.

[Wall Meadow](screenshots/pose_1.jpg) · [Flower Slope](screenshots/pose_2.jpg) · [Outer Gate](screenshots/pose_3.jpg) · [Trost Overlook](screenshots/pose_4.jpg) · [Valley Aerial](screenshots/pose_5.jpg) · [Canal Arches](screenshots/pose_6.jpg)

![Six samples from the ch1 tour](screenshots/flythrough-strip.jpg)

## Screenshots

Each chapter starts at view 1. The tour strip shows six frames from the `ch1` 60-second tour.

| Chapter 1 · Wall Meadow | Chapter 139 · Late Sun |
|---|---|
| ![The tree above Wall Rose and the U-shaped Trost district](screenshots/chapter-ch1.jpg) | ![Late sun over the valley town](screenshots/chapter-ch139.jpg) |

| Extra 1 · Memorial | Extra 2 · Night Siege |
|---|---|
| ![Iron fence, vintage cars and stone town](screenshots/chapter-extra1.jpg) | ![Black aircraft and two launchers that face the burning city](screenshots/chapter-extra2.jpg) |

| Extra 3 · Giant Tree | Chapter 1 · Canal Arches |
|---|---|
| ![Conifers and ruins below the 168 m tree](screenshots/chapter-extra3.jpg) | ![Canal bridges and arches in Wall Rose](screenshots/pose_6.jpg) |

| Flower Slope | Outer Gate | Trost Overlook |
|---|---|---|
| ![Flower slope below the summit tree](screenshots/pose_2.jpg) | ![Outer gate and two windmills](screenshots/pose_3.jpg) | ![U-shaped Trost district and Wall Rose](screenshots/pose_4.jpg) |

| Valley Aerial | Tour frames |
|---|---|
| ![Valley aerial over Wall Rose, Trost and the hill](screenshots/pose_5.jpg) | ![Six tour frames](screenshots/flythrough-strip.jpg) |

## Build and checks

Run these commands from the demo directory with the workspace dependencies available.

```bash
cd source
npm run build:dev
npm run build
```

The build writes the production page, a readable copy and a development page.
Press **B** in the development page to measure the tour at a fixed resolution.
Run `node source/terrain.mjs` to check terrain parity across all five chapters.
Run `node source/geo.mjs` to check the tree, lots, walls and clearance.

See the [world specification](WorldSpec.md) for the layout, camera coordinates and light values.
The [verification report](VERIFY_REPORT.md) lists the commands, results and limits.

### SHA-256 for v15

| Page | SHA-256 |
| --- | --- |
| `index.html` | `6a76bf6f0944e00a3be83e8d63e1bec729c31b897248213d907c86f4f81fd741` |
| `dev.html` | `c36840eac8b72d41d0048273d96c6e4734ac9b4c7a68ca5d427f140f09bf6b0b` |
| `readable.html` | `7be90878de46aca61b99209f4f4e3a63b8905e547b273acdb0479baaacd1e3a2` |
