# Hill of Swords

![Golden hour from the hollow](screenshots/pose_1.jpg)

Swords and spears mark the graves of the Band of the Falcon.
The Dragon Slayer rises above the summit. Its model follows the Wushimowan Studio replica.
The sword has a chipped scratched iron flat with dried blood stains. Its collar is a grooved block with a half-circle lock plate and a D-ring. The grip has a pale leather spiral wrap and a hex pommel.
A loose pale leather band ties at the top of the handle under the pommel and streams in the wind.
Wind bends the grass in Summer and drives snow over the hill in Winter.
The scene takes its setting from the [Hill of Swords in Berserk](https://berserk.fandom.com/wiki/Hill_of_Swords).

Open [index.html](index.html) in a browser with WebGPU.
Select **Explore the hill**. The page generates all geometry, textures and sound locally.

## Hour Change

The first visit starts at **Golden hour**. Press **V** to advance one hour preset.
Alternatively, open the menu and select an hour under **Hour Change**.
Each change keeps your position and direction. Press **H** to see the hour and season.

The page saves the selection in `localStorage` under `hillHour`.
For a capture, add `?hour=dawn` to the URL.
A valid override ignores the saved hour and prevents changes to the saved value.
Remove the parameter to restore your selection.

| Hour | URL value | Light and atmosphere |
| --- | --- | --- |
| Golden hour | `golden` | Low backlight catches the crest and blade edges. The hollow stays blue. |
| Dawn | `dawn` | Peach light enters from the right through dense mist. |
| Noon | `noon` | High sunlight casts short shadows down the slope. |
| Dusk | `dusk` | Red light enters from the left under violet clouds. |
| Night | `night` | Moonlight reflects from steel under stars and blue clouds. |

## Season

The first visit starts in **Summer**. Press **T** or use **Season** in the menu to change season.
The camera stays in place. All five hours work in both seasons.

| Season | URL value | Appearance |
| --- | --- | --- |
| Summer | `summer` | Wind moves green grass, golden seed heads and airborne seeds. |
| Winter | `winter` | Snow buries the grass and settles on iron and rocks. Wind drives flakes through denser fog. |

The page saves the season in `localStorage` under `hillSeason`.
Use [?season=winter&hour=dusk](index.html?season=winter&hour=dusk) to see Winter at Dusk.
Use [?season=summer](index.html?season=summer) to force Summer with the saved hour.
Each valid URL value protects its own saved setting, even when you use the menu or keyboard.
Remove the parameters to restore your choices.

## Controls

| Input | Action |
| --- | --- |
| W, A, S, D | Move forward, left, back or right. |
| Mouse | Look around. |
| Q, E or Space | Descend with Q. Ascend with E or Space. |
| Left Shift | Move faster. |
| 1–6 | Select a fixed view and stop the tour. |
| T | Switch between Summer and Winter. |
| V | Select the next hour. |
| F | Start or stop the 60-second tour. |
| M | Mute or restore sound. |
| H | Show or hide the season, hour, frame time and position. |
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
<summary>Summer at Golden hour · Views 2–6 and the tour</summary>

![2. West slope](screenshots/pose_2.jpg)
![3. Sword field below the Dragon Slayer](screenshots/pose_3.jpg)
![4. Dragon Slayer at the summit](screenshots/pose_4.jpg)
![5. Far ridge](screenshots/pose_5.jpg)
![6. Above the field](screenshots/pose_6.jpg)
![Six views and six tour frames](screenshots/flythrough-strip.jpg)

</details>

<details>
<summary>Summer · Other hours from the hollow</summary>

| Dawn | Noon |
| --- | --- |
| ![Dawn](screenshots/hour-dawn.jpg) | ![Noon](screenshots/hour-noon.jpg) |
| Dusk | Night |
| ![Dusk](screenshots/hour-dusk.jpg) | ![Night](screenshots/hour-night.jpg) |

</details>

<details>
<summary>Winter at Golden hour · Views 1–6 and the tour</summary>

![1. Hollow in Winter](screenshots/winter_1.jpg)
![2. West slope in Winter](screenshots/winter_2.jpg)
![3. Snow over the sword field](screenshots/winter_3.jpg)
![4. Snow on the Dragon Slayer](screenshots/winter_4.jpg)
![5. Far ridge in Winter](screenshots/winter_5.jpg)
![6. Above the field in Winter](screenshots/winter_6.jpg)
![Six Winter views and six tour frames](screenshots/winter-flythrough-strip.jpg)

</details>

<details>
<summary>Winter · Dusk and Night from the hollow</summary>

| Dusk | Night |
| --- | --- |
| ![Winter at Dusk](screenshots/winter-hour-dusk.jpg) | ![Winter at Night](screenshots/winter-hour-night.jpg) |

</details>

## Build

Run `npm --prefix source run build` from this directory. The build uses esbuild.
Run `npm --prefix source test` to check offline operation and controls.
See the [world specification](WorldSpec.md) and [verification report](VERIFY_REPORT.md).
