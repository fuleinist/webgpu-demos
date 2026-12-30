# Hill of Swords

![Golden hour from the hollow](screenshots/pose_1.jpg)

Swords and spears mark the graves of the Band of the Falcon.
A stone tower stands on the crest. Wind moves the grass and the torn banners.
The scene takes its setting from the [Hill of Swords in Berserk](https://berserk.fandom.com/wiki/Hill_of_Swords).

Open [index.html](index.html) in a browser with WebGPU.
Select **Explore the hill**. The page generates all geometry, textures and sound locally.

## Hour Change

The first visit starts at **Golden hour**. Press **V** to advance one hour preset.
Alternatively, open the menu and select an hour under **Hour Change**.
Each change keeps your position and direction. Press **H** to see the active hour.

The page saves the selection in `localStorage` under `hillHour`.
For a capture, add `?hour=dawn` to the URL.
A valid override ignores the saved hour and prevents changes to the saved value.
Remove the parameter to restore your selection.

| Hour | URL value | Light and atmosphere |
| --- | --- | --- |
| Golden hour | `golden` | Low backlight catches the crest and blade edges. The hollow stays blue. |
| Dawn | `dawn` | Peach light enters from the right through dense mist. |
| Noon | `noon` | High sunlight casts short shadows across green grass. |
| Dusk | `dusk` | Red light enters from the left under violet clouds. |
| Night | `night` | Moonlight reflects from steel under stars and blue clouds. |

## Controls

| Input | Action |
| --- | --- |
| W, A, S, D | Move forward, left, back or right. |
| Mouse | Look around. |
| Q, E or Space | Descend with Q. Ascend with E or Space. |
| Left Shift | Move faster. |
| 1–6 | Select a fixed view and stop the tour. |
| V | Select the next hour. |
| F | Start or stop the 60-second tour. |
| M | Mute or restore sound. |
| H | Show or hide the hour, frame time and position. |
| Esc | Open the menu. |
| Touch | Drag on the left to move. Drag on the right to turn. |

On a touch screen, use **Menu**, **Sound** and **Tour**. The menu also contains the view and quality controls.

## Quality

| Tier | Scatter | Shadow width | Samples per pixel | Shaft steps |
| --- | --- | --- | --- | --- |
| High | All | 4096 | 4 | 34 |
| Medium | Half | 2048 | 4 | 24 |
| Low | Quarter | 2048 | 1 | 12 |

The page selects a tier from pointer type and device memory.
A manual change reloads the page. The renderer adjusts resolution first and then draw distance.
If a load fails, the next visit tries a lower tier when possible.

## Views

<details>
<summary>Golden hour from five more positions and the tour</summary>

![West slope](screenshots/pose_2.jpg)
![Field standard](screenshots/pose_3.jpg)
![Summit tower](screenshots/pose_4.jpg)
![Far ridge](screenshots/pose_5.jpg)
![Above the field](screenshots/pose_6.jpg)
![Six views and six tour frames](screenshots/flythrough-strip.jpg)

</details>

<details>
<summary>Compare the other hours from the hollow</summary>

| Dawn | Noon |
| --- | --- |
| ![Dawn](screenshots/hour-dawn.jpg) | ![Noon](screenshots/hour-noon.jpg) |
| Dusk | Night |
| ![Dusk](screenshots/hour-dusk.jpg) | ![Night](screenshots/hour-night.jpg) |

</details>

## Build

Run `npm --prefix source run build` from this directory. The build uses esbuild.
Run `npm --prefix source test` to check offline operation and controls.
See the [world specification](WorldSpec.md) and [verification report](VERIFY_REPORT.md).
