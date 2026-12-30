# Hill of Swords verification

Chromium used the **NVIDIA GeForce RTX 3090** through ANGLE D3D11.
The browser exposed `nvidia ampere` to WebGPU. The preload read the adapter name from Chromium.
All profiles ran on this GPU. The laptop and mobile profiles emulate viewports and quality settings.
They do not measure power, memory limits, drivers or frame times on physical laptops or phones.

## Gates

The runner measures GPU time from the main pass to the final composite. RAF measures browser frame pacing.
The desktop gate limits the mean to 11 ms and the peak to 16.7 ms.
The laptop gate limits the mean to 16.7 ms and p99 to 20 ms.
The mobile gate requires at least 30 fps and a mean of at most 33.3 ms without a memory failure.
The runner also lists peak targets of 22 ms for laptop and 50 ms for mobile.

| Round | Profile | Tier | Pixels | Seconds | Samples | Mean ms | p99 ms | Peak ms | RAF fps |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Desktop | High | 2560×1440 | 60 | 3613 | 4.893 | 5.921 | 11.514 | 60.0 |
| 1 | Laptop | Medium | 1920×1080 | 60 | 3601 | 3.777 | 8.028 | 14.708 | 60.0 |
| 1 | Mobile | Low | 844×390 | 38.8 | 2326 | 3.565 | 5.242 | 6.587 | 60.0 |
| 2 | Desktop | High | 2560×1440 | 60 | 3612 | 4.389 | 8.200 | 16.475 | 60.0 |
| 2 | Laptop | Medium | 1920×1080 | 60 | 3610 | 3.249 | 10.595 | 16.626 | 60.0 |
| 2 | Mobile | Low | 844×390 | 38.9 | 2334 | 3.291 | 12.458 | 16.985 | 60.0 |

All six runs met the numeric gates. No run required a retry.
Each profile captured all six poses and six tour samples in each round.
The reports show zero page errors, zero WGSL errors and zero WebGPU validation warnings.
The audit found no black frames. Final mean luminance ranged from 89 to 137 across the profiles.

The mobile runner stops before the full 60-second tour ends. It uses a device pixel ratio of 2.
The mobile screenshots measure 1688×780. The benchmark fixes the canvas at 844×390.

## Visual review

The same isolated reviewer inspected the reference, six 1600×900 JPEGs and the 1440×1080 strip.
The reviewer saw no code or performance logs. Each strip shows the poses first and the tour samples last.

| Pass | Critical | Major | Minor | Verdict |
| --- | --- | --- | --- | --- |
| 1 | 0 | 3 | 2 | Fail |
| 2 | 0 | 0 | 2 | Pass |

The first pass found three major issues.

1. The side slopes hid the foothills. The clouds lacked pink openings. I lowered the shoulders and added horizontal breaks in the clouds.
2. The grass looked like straw over bare dirt. I tapered the blades, increased coverage and added green lower growth.
3. The mountains looked flat. The hill ended in a dark arc. I added rolling spurs, slope lighting and cooler haze.

The reviewer also found overlaps behind the standard and repeated details on the weapons and tower.
I shortened markers behind the cloth and varied the tears, pommels, steel finish and masonry joints.
The first build and its evidence remain in `.tmp/snapshot_v1/`.

## Residuals

- Poses 2 and 3 show a few bright triangular seed heads that appear separate from their stems.
- Poses 1 and 4 still show similar faceted pommels and regular bright joints on the tower.
- The comparison uses a landscape camera with an estimated lens. The painting and the 16:9 captures have different aspect ratios.
- The grass uses more green and gold than the painted coral slope. The foreground is a little darker.
- Still images can show aliasing. They cannot exclude shimmer between samples.

Pillow measured matching regions as fractions of the full frame. The values give mean sRGB bytes.

| Region | Painting | Final pose 1 |
| --- | --- | --- |
| Upper sky | 170.55, 123.80, 149.88 | 194.4, 135.6, 142.8 |
| Cloud band | 166.60, 139.16, 158.86 | 185.8, 132.9, 144.1 |
| Middle slope | 124.71, 104.05, 126.41 | 103.0, 96.8, 98.7 |
| Foreground | 38.00, 66.51, 98.93 | 38.5, 59.2, 86.6 |

## Reproduction

Run these commands in the demo directory. Use the cached browser and the existing dependencies at the root.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
mkdir -p .tmp verify_out/desktop-gpu verify_out/laptop verify_out/mobile screenshots
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
npm --prefix source run build:dev
for profile in desktop-gpu laptop mobile
do
  dir="verify_out/$profile"
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out "$dir" --profile "$profile" > "$dir/$profile.log" 2>&1
done
node source/hours.mjs
npm --prefix source run build
cp index.html .tmp/first.html
npm --prefix source run build
cmp .tmp/first.html index.html
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile
npm --prefix source test
ffmpeg -v error -y -i verify_out/desktop-gpu/pose_%d.png -vf scale=1600:-2:flags=lanczos -q:v 2 screenshots/pose_%d.jpg
ffmpeg -v error -y -i verify_out/desktop-gpu/strip.png -q:v 2 screenshots/flythrough-strip.jpg
for hour in dawn noon dusk night
do
  ffmpeg -v error -y -i "verify_out/desktop-gpu/hour-$hour.png" -vf scale=1600:-2:flags=lanczos -q:v 2 "screenshots/hour-$hour.jpg"
done
```

The Windows run used PowerShell equivalents for the environment, loops and redirection.
Node compared the builds byte by byte. The audit accepts output directories as positional arguments.
It checks the three HTML files, reads the JSON reports, checks sizes and luminance, and makes the strips.

## Build and controls

The production build measures 47,407 bytes and 21,061 bytes with gzip at level 9.
Two builds produced identical bytes. The SHA-256 digest is `4080871ac4631d5c5d8b83c1ffbba76c8fa5db523295c27c48e510addce82bb2`.

The audit found no external references. The offline production test recorded zero errors and zero network requests.
The controls test passed for keyboard and touch. It checked the six views, movement, tour, menu, mute and HUD.
It checked the quality switch and simulated an interrupted load.
The test cycled through all five hours without a reload or a change to the camera coordinates.
It checked saved choices, all five overrides, an unknown slug and the return to the saved hour.
The four alternate captures used pose 1 at 2560×1440 on High. The script checked that storage still held Golden hour.
Pillow verified all eleven JPEG files. The poses and hours measure 1600×900. The strip measures 1440×1080.
