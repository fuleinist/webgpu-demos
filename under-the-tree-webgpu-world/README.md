# Under the Tree

![The summit tree, the wall and the city](screenshots/pose_1.jpg)

One tree marks five chapters in the history of the town below the hill.
The scene draws on *Attack on Titan*. It contains no people.

Open [index.html](index.html) in a browser with WebGPU. Select **Explore the hill**.
The page generates the terrain, buildings, plants, skies and sound locally. It works offline.

## Chapters

Select a chapter in the start menu or press **Esc** during exploration. The scene changes immediately.
Press **C** for the next chapter or **X** for the previous chapter.
Scene 1 centres Trost on the gate at `(34, -536)`. The other chapters keep the town at `(0, -700)`. Each chapter has six unique views and its own 60-second tour.
When the camera sits at the active view position, a chapter switch moves it to the matching view in the new chapter. Elsewhere, the camera stays in place.

| Chapter | Scene | Hero view | Capture at view 1 |
|---|---|---|---|
| [To You, 2,000 Years From Now](index.html?chapter=ch1) | Blue flowers, Trost, Wall Rose and a canal | Wall Meadow | [Day](screenshots/chapter-ch1.jpg) |
| [Toward the Tree on That Hill](index.html?chapter=ch139) | Late sun over the valley town | Late Sun | [Afternoon](screenshots/chapter-ch139.jpg) |
| [Extra 1 · The city remembers](index.html?chapter=extra1) | Iron fence, vintage cars and a gravel drive through grass | Memorial | [Memorial](screenshots/chapter-extra1.jpg) |
| [Extra 2 · War at night](index.html?chapter=extra2) | X-47B aircraft drop 3D bombs beyond two eight-wheel launchers | Night Siege | [Night](screenshots/chapter-extra2.jpg) |
| [Extra 3 · Ruins and the giant tree](index.html?chapter=extra3) | Birds circle a 168 m tree above the hollow and broken walls | Giant Tree | [Ruins](screenshots/chapter-extra3.jpg) |

In Extra 1 and Extra 2, one gravel drive crosses the grassy hill. Both scenes omit street lamps and paving.
Select **Vintage Cars** or **Smoke Towers** to see the drive.
**Night Siege** and **Air Raid** show the aircraft and falling bombs in the sky. The upper right corner has no inset.
In Extra 3, **Hollow Arch** frames the 6.27 m wide opening. **Trunk Ascent** looks up the trunk.
**Crown Flight** shows the upper branches and birds.

The first visit starts at `ch1`. The page saves your choice in `localStorage` under `underTreeChapter`.
A valid URL such as `index.html?chapter=extra2` overrides the saved choice on load.
You can still change chapters during the visit. The override protects your saved choice.
Remove the parameter to restore it.

## Controls

| Input | Action |
|---|---|
| Mouse or right touch area | Look around |
| WASD or left touch area | Move |
| Q / E or Space | Descend / ascend |
| Left Shift | Move faster |
| 1–6 | Select a view for the active chapter |
| F or Tour | Start or stop the active chapter 60-second tour |
| C / X | Select the next or previous chapter |
| M or Sound | Mute or restore sound |
| H | Show the chapter, view label, position and frame time |
| Esc or Menu | Pause and change settings |

Use the menu to select a view on a touch screen. The view list updates when you change chapter.
The page selects High, Medium or Low from device memory and pointer type.
A manual quality change reloads the page. A failed load can reduce quality on the next visit.

## Views for ch1

**Wall Meadow** frames the tree and blue flowers above the road to Trost.
The district wall stands 177.08 m from the tree. Wall Rose crosses the valley 536 m from the tree.
The four later chapters retain their original valley town.

| Wall | Canon radius | What Scene 1 shows |
|---|---|---|
| Sina | 250 km | Outside the scene, 130 km inside Rose |
| Rose | 380 km | A straight section 5.3 km long and 50 m high |
| Maria | 480 km | A 50 m band on the horizon, 8 km from Rose for a 100 km gap |

Select **Outer Gate** to see the oak doors between the two windmills.
Twelve houses and two parked cars flank the approach outside the wall.
Both road gates have 9 × 15 m openings, iron grilles and guardhouses.

Select **Trost Overlook** to see the semicircle from outside.
A 43 m wall with a 360 m radius encloses 1,555 houses with terracotta roofs.
Diagonal avenues and a ring road surround the plaza and its 78 m keep.
Four stone bridges cross the 30 m canal. Each bridge has three arches.
The water surface lies at Y = −0.50 m. The banks rise 0.10 m above the water.

**Valley Aerial** looks from the inner city across Rose, Trost and the hill toward Maria.
**Canal Arches** looks along the water toward the twin openings in Rose.

[Wall Meadow](screenshots/pose_1.jpg) · [Flower Slope](screenshots/pose_2.jpg) · [Outer Gate](screenshots/pose_3.jpg) · [Trost Overlook](screenshots/pose_4.jpg) · [Valley Aerial](screenshots/pose_5.jpg) · [Canal Arches](screenshots/pose_6.jpg)

![Six samples from the ch1 tour](screenshots/flythrough-strip.jpg)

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

See the [world specification](WorldSpec.md) for the layout, camera coordinates and light values.
The [verification report](VERIFY_REPORT.md) lists the commands, results and limits.
