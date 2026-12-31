# Under the Tree

![The summit tree, the wall and the city](screenshots/pose_1.jpg)

One tree marks five chapters in the history of the town below the hill.
The scene draws on *Attack on Titan*. It contains no people.

Open [index.html](index.html) in a browser with WebGPU. Select **Explore the hill**.
The page generates the terrain, buildings, plants, skies and sound locally. It works offline.

## Chapters

Select a chapter in the start menu or press **Esc** during exploration. The scene changes immediately.
Press **C** for the next chapter or **X** for the previous chapter. At the starting position of view 1, the first two chapters share a wide view.
The three extra chapters use the original close view. Elsewhere, the camera stays in place.

| Chapter | Scene | Suggested view | Capture at view 1 |
|---|---|---|---|
| [To You, 2,000 Years From Now](index.html?chapter=ch1) | Blue flowers and the ring wall | 1 | [Day](screenshots/chapter-ch1.jpg) |
| [Toward the Tree on That Hill](index.html?chapter=ch139) | Late sun over the valley town | 2 | [Afternoon](screenshots/chapter-ch139.jpg) |
| [Extra 1 · The city remembers](index.html?chapter=extra1) | A fence and lamps surround the memorial | 3 | [Memorial](screenshots/chapter-extra1.jpg) |
| [Extra 2 · War at night](index.html?chapter=extra2) | Aircraft cross a burning city | 4 | [Night](screenshots/chapter-extra2.jpg) |
| [Extra 3 · Ruins and the giant tree](index.html?chapter=extra3) | Conifers grow through broken streets | 5 | [Ruins](screenshots/chapter-extra3.jpg) |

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
| 1–6 | Select a view |
| F or Tour | Start or stop the 60-second tour |
| C / X | Select the next or previous chapter |
| M or Sound | Mute or restore sound |
| H | Show the chapter, position and frame time |
| Esc or Menu | Pause and change settings |

Use the menu to select a view on a touch screen.
The page selects High, Medium or Low from device memory and pointer type.
A manual quality change reloads the page. A failed load can reduce quality on the next visit.

## Views

[Wide view](screenshots/pose_1.jpg) · [Valley](screenshots/pose_2.jpg) · [Plaza](screenshots/pose_3.jpg) · [Street](screenshots/pose_4.jpg) · [Regrowth](screenshots/pose_5.jpg) · [Aerial](screenshots/pose_6.jpg)

![Six samples from the tour](screenshots/flythrough-strip.jpg)

## Build and checks

Run these commands from the demo directory with the workspace dependencies available.

```bash
cd source
npm run build:dev
npm run build
```

The build writes the production page, a readable copy and a development page.
Press **B** in the development page to measure the tour at a fixed resolution.

See the [world specification](WorldSpec.md) for camera coordinates and light values.
The [verification report](VERIFY_REPORT.md) lists the commands, results and limits.
