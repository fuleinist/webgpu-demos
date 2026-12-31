# Under the Tree verification for v5

## Scope and measurements

The baseline is `.tmp/snapshot_v4/` in the worktree. Its source, production HTML and documentation matched the working files before this change.
The branch is `feat/under-the-tree-webgpu-world`. All coordinates use metres with Y up.

### Night Siege and Air Raid

The new mesh has 408 triangles per instance, including the bombs and effects. Only `extra2` draws its 48 instances.
Six headings carry two opposing groups of 24 aircraft. They fly 1,800 m at 30 m/s in 60 s between Y = 91 and 110 m.
The vertex shader uses the time in `U.cam.w` and one fixed record per aircraft.
The record stores the roof coordinates and release phase. The new draw reuses the same buffers for every frame.
A comparison with v4 found the same code in `render()`, `frame()` and `scenery()`.
The change adds no allocations to `render()` or `frame()`. The existing WebGPU commands and timestamp readbacks remain in place.

Each plane drops three bombs per crossing, or 144 bombs per minute across the formation.
Groups start 1.25 s apart. A packed vertex attribute selects release offsets of 0, 0.72 and 1.44 s.
At least five bombs were airborne across the valley at each of 3,600 samples at 60 Hz.
Each bomb starts 1 m below its aircraft. It keeps its own horizontal velocity and falls under 9.81 m/s² for 2.19 to 3.49 s.
The three paths end at 2 m intervals on a roof. The shader reduces horizontal speed for each later release.
The 108 impact points on 36 roofs span X = −257.13 to 261.77, Y = 32.31 to 79.48 and Z = −739.34 to −374.30.
The shader places a 0.42 s flash, a 3.6 s smoke puff and eight 1.1 s sparks at the same point.

I projected aircraft centres into both views at 60 Hz over a complete cycle.
I counted only centres with horizontal offsets between 0.14 and 0.61 and vertical offsets between 0.04 and 0.34 in camera space.
These offsets divide the horizontal and vertical positions by forward depth. They exclude the central trunk and frame edges.
Night Siege contained 10 to 18 centres and Air Raid contained 8 to 14. These counts measure projection before depth testing.

### Launchers

The closest carrier vertices to the trunk axis lie at radii of 5.45 and 7.15 m.
Both carriers retain their original centres, yaw and rack elevations. The first faces local +X and the second faces local −X before rotation.

| Carrier | Centre XYZ | Yaw in radians | Rack elevation |
|---|---|---|---|
| Left | (−8.8, 22, −5.6) | 0.22 | 59.04° |
| Right | (8.2, 22, −8.8) | −0.34 | 52.71° |

I counted the mesh indices at each construction step and divided by three.

| Part group | Triangles per carrier |
|---|---:|
| Chassis, armour, glazing slit, hatch, doors, mirrors, stowage, grille, lights, bumper, hooks and exhaust stacks | 804 |
| Four axles, eight tyres with tread, hubs, mudguards and fuel tanks | 3,400 |
| Four outriggers, pads, turntable, training cradle, pivots and hydraulic rams | 564 |
| Three tiers of two pods, end hatches, ribs and side rails | 1,272 |
| Total per carrier | 6,040 |
| Both carriers | 12,080 |

### Giant Tree and Broken Walls

The original trunk had a nominal diameter of 2 × (1.48 + 1.15) = 5.26 m at ground level before fluting.
It had no hole. The previous opening multiplier is 0 by convention.
The new opening measures 6.60 × 6.41 m before the rim.
A horizontal section through the inner root edges at Y = 22 leaves 6.27 m clear. The inner rim rises 6.21 m.
The clear width and rise equal 1.19 and 1.18 times the original diameter. The minimum ratios are 1.1 and 0.6.
The measurement excludes the new buttresses from the trunk diameter.
The arch faces 0.46 radians from +Z toward +X. A continuous wall curves 4.3 m into the recess.
Shade extends across the original ground. The shader suppresses grass inside 5.8 m of the centre in this chapter.
I moved one broken wall from X = 6 to X = 5 to expose the left rim.
All 274,564 crown vertices match v4 in position and material.
The crown retains its eight tiers and reaches Y = 64, exactly 42 m above the summit.

### Flock and clearance

Only `extra3` draws the 20 birds. Each has a small body and two wing quads, for 20 triangles per bird.
They circle every 60 s at radii of 24.39 to 35.29 m. Their mean heights range from 9.34 to 19.47 m above the crown.
Vertical motion adds up to 0.42 m in either direction. The wing period is 0.5 s.

I compared each complete circular path with all 30 cameras and 3,000 tour samples.
The minimum distance to any orbit was 31.96 m before body motion. A 2 m allowance for wings and bobbing leaves over 29.9 m.
The nearest vertices of the left carrier, right carrier and lower tree were 8.35, 3.39 and 8.57 m from the camera samples.

## Terrain parity

| Chapter | Signature (SHA-256) | Shared meshes drawn | Result |
|---|---|---|---|
| ch1 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| ch139 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| extra1 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| extra2 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |
| extra3 | `0729f6a4c1589a61ed010095a671e395ed78b163d2eded5280e5e41d071d400d` | `terrain,valley,farHills` | PASS |

The builder uploaded 3 terrain meshes (`terrain=77a5a6bc99ff`, `valley=88b9590c755e`, `farHills=291cf855ba17`).

## Aligned valley town counts and centroids

| Chapter | Buildings | Centroid X (m) | Centroid Z (m) | Distance from (0, −700) | Minimum buildings | Max distance |
|---|---|---|---|---|---|---|
| ch1 | 3082 | −0.28 | −698.68 | 1.35 m | 2000 | 20 m |
| ch139 | 3656 | −1.57 | −700.55 | 1.66 m | 2000 | 20 m |
| extra1 | 3757 | 0.62 | −683.87 | 16.14 m | 2000 | 20 m |
| extra2 | 3198 | 0.58 | −700.91 | 1.08 m | 2000 | 20 m |
| extra3 | 3136 | 1.42 | −700.10 | 1.42 m | 2000 | 20 m |

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [desktop-gpu](verify_out/desktop-gpu/desktop-gpu.log) | 0 | 2560x1440 | 60.0 | 3601 | 4.608 | 11 | 6.985 | 9.736 | 16.7 | 60.0 | 0 |
| [laptop](verify_out/laptop/laptop.log) | 1 | 1920x1080 | 60.0 | 3614 | 3.721 | 16.7 | 8.244 | 9.907 | 22 | 60.0 | 0 |
| [mobile](verify_out/mobile/mobile.log) | 2 | 844x390 | 39.1 | 2345 | 3.810 | 33.3 | 6.154 | 9.944 | 50 | 60.0 | 0 |
| [bench-extra2](verify_out/bench-extra2.log) | 0 | 2560x1440 | 60.0 | 3611 | 5.290 | 11 | 6.384 | 8.095 | 16.7 | 60.0 | 0 |

The three standard runs used the default chapter. The last row measures the night tour with the carriers and bombers.
All captures reported zero page errors, WGSL errors and WebGPU validation warnings.

## Captures and palette

Each chapter run produced one 2560 × 1440 PNG. I exported the two changed chapter views as 1600 × 900 JPEGs at quality 94.
I chose the Night Siege gallery frame at 12.116 s to show three distinct drops near the right searchlight.
The PNG column uses the original verification runs. The first three chapters retain their approved gallery images. I measured the new PNGs for all five chapters.
I exported the six desktop poses at 1600 × 900 and arranged the six flight samples in a 1600 × 1350 strip.

| Chapter | View 1 | PNG RGB | PNG luma | Gallery RGB | Gallery luma |
|---|---|---|---:|---|---:|
| [ch1](screenshots/chapter-ch1.jpg) | Wall Meadow | 49.04/80.88/89.41 | 74.73 | 49.01/80.83/89.49 | 74.69 |
| [ch139](screenshots/chapter-ch139.jpg) | Late Sun | 82.35/87.48/52.90 | 83.89 | 82.28/87.45/52.92 | 83.86 |
| [extra1](screenshots/chapter-extra1.jpg) | Memorial | 161.74/168.08/149.60 | 165.40 | 161.78/168.09/149.72 | 165.42 |
| [extra2](screenshots/chapter-extra2.jpg) | Night Siege | 49.43/35.34/37.49 | 38.49 | 47.82/34.61/36.90 | 37.58 |
| [extra3](screenshots/chapter-extra3.jpg) | Giant Tree | 180.86/186.26/179.43 | 184.62 | 180.98/186.49/179.54 | 184.82 |

### Four equal horizontal bands

The table gives mean gallery RGB and the largest absolute difference per chapter.
The v4 columns compare each channel with the approved JPEGs. The final column compares the gallery with the original WorldSpec source table.
For grey references I used Rec. 709 luma weights on sRGB bytes.

| Chapter | Top | Upper middle | Lower middle | Bottom | Gallery vs v4 | New PNG vs v4 | Gallery vs source |
|---|---|---|---|---|---:|---:|---:|
| ch1 | 53.61/94.40/115.68 | 79.06/122.99/156.63 | 41.23/66.05/67.60 | 22.13/39.89/18.03 | 0.00 | 0.15 | 49.32 |
| ch139 | 104.04/106.44/79.90 | 86.24/86.92/64.19 | 77.09/79.87/45.28 | 61.76/76.55/22.30 | 0.00 | 0.17 | 36.04 |
| extra1 | 166.37/179.44/161.35 | 171.01/174.67/167.96 | 150.35/154.20/135.19 | 159.37/164.07/134.38 | 0.00 | 0.27 | 47.07 |
| extra2 | 37.23/31.94/40.83 | 44.12/29.55/31.04 | 70.55/40.58/30.60 | 39.36/36.36/45.14 | 4.56 | 4.11 | 172.29 |
| extra3 | 221.59/224.45/222.50 | 214.96/217.80/215.36 | 198.65/202.82/198.68 | 88.72/100.89/81.63 | 2.64 | 2.67 | 92.09 |

**Residual for the original source table**

The largest change from v4 was 4.56 units in the gallery and 4.11 in the new PNGs. Both meet the 10-unit preservation limit.
The literal 10-unit limit against the original reference images fails for all five chapters. The approved baseline also exceeded it.
For example, the source gives grey 206 for the top night band. The approved night render has RGB 38.78/33.08/42.28.
I kept the lighting and recorded the v4 render values separately in WorldSpec. The original reference table remains intact.
The automated audit tests luma and RGB separation between chapters.

### Visual evidence

- [Night Siege](screenshots/chapter-extra2.jpg) shows a swept wing near (1305, 270) and three bombs near (1282, 277), (1279, 292) and (1298, 326).
- [Launchers](verify_out/views/extra2/pose_2.png) shows the pods, four axles, stabilisers and cab.
- [Air Raid](verify_out/views/extra2/pose_3.png) shows the aircraft and a falling bomb above the city.
- [Giant Tree](screenshots/chapter-extra3.jpg) shows the dark opening and birds around the crown.
- [Broken Walls](verify_out/views/extra3/pose_2.png) shows the inner wall, arched roots and shaded floor.
- [Tour strip](screenshots/flythrough-strip.jpg) shows six samples from the desktop benchmark.

### Visual review

The isolated reviewer found no critical defects. The first pass flagged one major issue with aircraft and bomb visibility.
I added edge light, reduced the contrails, staggered the releases and removed a root from the recess.
The second review found clearer wings and a clean opening. It still flagged one major issue with bomb visibility in the default still.
The reviewer also noted the regular arch and limited space above the birds.

The final gallery review found zero critical and zero major issues at 12.116 s.
The three bombs appear against the right searchlight. The aircraft remains faint, and smoke can obscure drops at other times.

## Per-chapter view labels

| Key | ch1 | ch139 | extra1 | extra2 | extra3 |
|---|---|---|---|---|---|
| 1 | Wall Meadow | Late Sun | Memorial | Night Siege | Giant Tree |
| 2 | Flower Slope | Trunk Valley | Iron Fence | Launchers | Broken Walls |
| 3 | Outer Gate | Town Crest | Vintage Cars | Air Raid | Mossy Rubble |
| 4 | Wall Walk | Market Roofs | Stone Streets | Burning City | Lost Streets |
| 5 | Valley Aerial | Basin Aerial | City Aerial | Fire Aerial | Ruin Aerial |
| 6 | Hill Crest | Grove Edge | Spire Overlook | Smoke Towers | Conifer Slope |

All 30 labels are unique across the five chapters.

## Commands and results

The working directory was `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/`.
I ran the following commands in Bash. I applied the same exports before each run.
The shell printed the individual exit codes. The tables give those codes for the final build.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp verify_out/desktop-gpu verify_out/laptop verify_out/mobile verify_out/chapters verify_out/views
cd source && npm run build:dev && npm run build && cd .. || exit $?
sha256sum index.html dev.html readable.html > verify_out/first.sha256 || exit $?
cd source && npm run build:dev && npm run build && cd .. || exit $?
sha256sum -c verify_out/first.sha256 || exit $?
for c in ch1 ch139 extra1 extra2 extra3; do
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/$c --profile desktop-gpu --poses 1 --skip-bench --query "chapter=$c" > verify_out/chapters/$c.log 2>&1
  echo "chapter $c $?"
done
for c in extra2 extra3; do
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/views/$c --profile desktop-gpu --poses 6 --skip-bench --query "chapter=$c" > verify_out/views/$c.log 2>&1
  echo "views $c $?"
done
for p in desktop-gpu laptop mobile; do
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/$p --profile $p > verify_out/$p/$p.log 2>&1
  echo "profile $p $?"
done
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/bench-extra2 --profile desktop-gpu --poses 1 --query "chapter=extra2" > verify_out/bench-extra2.log 2>&1
echo "extra2 benchmark $?"
NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html
echo "test $?"
NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs
echo "controls $?"
NODE_OPTIONS='--import=./source/angle.mjs' node source/hours.mjs
echo "hours $?"
node source/terrain.mjs
echo "terrain $?"
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile
echo "audit $?"
for f in README.md WorldSpec.md VERIFY_REPORT.md; do
 python "C:/Users/Nasal/AppData/Local/hermes/skills/writing/asd-ste100/scripts/ste-lint.py" "$f"
 echo "$f Hermes $?"
 python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" "$f"
 echo "$f Codex $?"
done
```

| Command or group | Exit | Result |
|---|---:|---|
| Both runs of `npm run build:dev` and `npm run build` | 0 each | 84,229 bytes for index, 105,452 for dev and 104,367 for readable |
| Both `sha256sum` commands | 0 each | Three byte-identical HTML files |
| Five chapter runs | 0 each | One hero view per chapter |
| Two runs with six views | 0 each | 12 PNGs |
| Three profiles and the extra night benchmark | 0 each | See the timing table |
| `source/test.mjs index.html` | 0 | Offline file access, zero errors and zero network requests |
| `source/controls.mjs` | 0 | Desktop and touch controls, chapter changes and crash recovery |
| `source/hours.mjs` | 0 | Five chapter samples |
| `source/terrain.mjs` | 0 | Five equal signatures |
| `source/audit.mjs` | 0 | Terrain, town, labels, tree heights, size, profiles, luma and RGB separation |
| Both STE scripts | 0 each | Zero hard violations for each of the three Markdown files |

### Replay test

I ran the following extra test offline. It returned 0. It fixes the animation timestamps for two fresh pages per chapter.
At 3.516 and 4.416 seconds each frame matched its counterpart on the second page.
The two times gave different hashes within each chapter. The test covers the same browser and GPU.

```bash
NODE_OPTIONS='--import=./source/angle.mjs' node --input-type=module <<'JS'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
let browser=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist']})
try{
 for(let chapter of ['extra2','extra3']){
  let hashes=[]
  for(let run=0;run<2;run++){
   let page=await browser.newPage({viewport:{width:1600,height:900}})
   await page.context().setOffline(true)
   await page.addInitScript(()=>{
    let raf=window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame=f=>f.name==='frame'?(window.tick=f,0):raf(f)
   })
   await page.goto(pathToFileURL('dev.html').href+'?chapter='+chapter)
   await page.waitForFunction(()=>typeof tick==='function')
   await page.click('#enter')
   for(let i=0;i<2;i++){
    await page.evaluate(i=>{for(let j=i?36:0;j<=(i?44:35);j++)tick(1000+j*100)},i)
    await page.waitForTimeout(400)
    let frame=await page.screenshot()
    let digest=createHash('sha256').update(frame).digest('hex')
    if(!run)hashes.push(digest)
    else assert.equal(digest,hashes[i])
   }
   await page.close()
  }
  assert.notEqual(...hashes)
  console.log(chapter,hashes)
 }
}finally{await browser.close()}
JS
```

### Gallery frame

The following command returned 0. I used frame 121 for the Night Siege JPEG.
The earlier preview used the same command with `[52,54,115,130,132]` and returned 0.

```bash
NODE_OPTIONS='--import=./source/angle.mjs' node --input-type=module <<'JS'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
let browser=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist']})
try{
 let page=await browser.newPage({viewport:{width:2560,height:1440}})
 await page.context().setOffline(true)
 page.on('pageerror',e=>{console.error(e);process.exitCode=1})
 page.on('console',m=>{if(['warning','error'].includes(m.type())){console.error(m.text());process.exitCode=1}})
 await page.addInitScript(()=>{
  localStorage.worldQuality='0,3686400,1'
  let raf=window.requestAnimationFrame.bind(window)
  window.requestAnimationFrame=f=>f.name==='frame'?(window.tick=f,0):raf(f)
 })
 await page.goto(pathToFileURL('dev.html').href+'?chapter=extra2')
 await page.waitForFunction(()=>typeof tick==='function')
 await page.click('#enter')
 let start=0
 for(let end of [118,121,123,126]){
  await page.evaluate(([start,end])=>{for(let j=start;j<=end;j++)tick(1000+j*100)},[start,end])
  start=end+1
  await page.waitForTimeout(1200)
  await page.screenshot({path:'.tmp/v5-gallery-'+end+'.png'})
 }
}finally{await browser.close()}
JS
```

I used Windows PowerShell for the JPEG export. Each export returned 0.

```powershell
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$codec=[Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$parameters=New-Object Drawing.Imaging.EncoderParameters(1)
$parameters.Param[0]=New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality,[long]94)
function Export-WorldGallery([string[]]$files,[string]$name) {
 $width=1600
 $height=if($files.Count -eq 1){900}else{1350}
 $bitmap=New-Object Drawing.Bitmap($width,$height)
 $graphics=[Drawing.Graphics]::FromImage($bitmap)
 $graphics.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
 $graphics.PixelOffsetMode=[Drawing.Drawing2D.PixelOffsetMode]::Half
 for ($i=0; $i -lt $files.Count; $i++) {
  $image=[Drawing.Image]::FromFile((Resolve-Path $files[$i]))
  if($files.Count -eq 1){$graphics.DrawImage($image,0,0,1600,900)}
  else{$graphics.DrawImage($image,[int](800*($i%2)),[int](450*[Math]::Floor($i/2)),800,450)}
  $image.Dispose()
 }
 $graphics.Dispose()
 $bitmap.Save((Join-Path (Get-Location) "screenshots/$name.jpg"),$codec,$parameters)
 $bitmap.Dispose()
}
$frames=@()
foreach($n in 1..6) {
 Export-WorldGallery "verify_out/desktop-gpu/pose_$n.png" "pose_$n"
 $frames+="verify_out/desktop-gpu/fly_$n.png"
}
Export-WorldGallery $frames 'flythrough-strip'
Export-WorldGallery "verify_out/chapters/extra3/pose_1.png" "chapter-extra3"
Export-WorldGallery ".tmp/v5-gallery-121.png" "chapter-extra2"
```

### Assumptions and scope

- Night Siege means view 1 of `extra2`. The six gallery poses and tour strip use the default `ch1` run.
- The two formations use opposite X directions. The lane duration includes the sections outside the camera frame.
- The bombs strike roofs inside the valley town. Each group uses one roof.
- The original nominal diameter sets the size target. The new collar includes the arch and flared roots.
- The 10-unit preservation comparison uses the approved renders. The source-image comparison remains a separate residual.
- The profile names describe emulated viewports and quality on one GPU. They do not represent separate physical devices.
- The allocation review covers new JavaScript work in the frame loop. It excludes the browser's internal WebGPU objects.
- I retained the controls, all five tours and all camera coordinates. No template change was necessary.

## Changed files

The list includes the project files and three supporting views. The table of hashes also covers inputs that did not change.

```text
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png
G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png
```

I also refreshed the ignored evidence in `verify_out/`. The original references and approved snapshot remain unchanged.

## SHA-256

The 37 rows exclude this report at `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md`.

| Absolute path | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `3c3f1940a7ef80183a1dd36eb88fe539373110bfba48d030ddbf30536f013c16` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `2d1009ae06036a5f4d24670b698d9b13a691e6d32783df4056ba849b17eb68cb` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `e4cbb20dfb94a0688781f5afc6621d5b8eeaa76682f4b5559a126a3361330f54` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `52d783abb1fb5b89e9c763f73fb46a728fc805999ccefee2741d6180f1ea63f5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `71044df59a9c9c2be3af76c69b223decc5fac5b50dd8bd48578c3fe2a9b834e4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/terrain.mjs` | `27126fd209f6bd79345b425896a31b6fcdaeabdfb1eeb6b0fcfde1ef67e9733e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `90ed11b38791f3fc2e4262348db220a3836c48d71eb179abba34004f59aaa415` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `ce4b5cb538590a702abea4192f74cdfbe03c371c6ef99855ea93ee0c6326eaed` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `2bc5d4b8206c2d3782a56e413ccd5a6e89d94b4458589772cc1f57fc11c6357d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `d18fd451657a408d440ac65edd4dc2d60049b927fe6f605c68a3a6279535ebe5` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ba84a29076127fe3360eef60f54a6768094a57048d1e10dfc3e3fba4a66e484c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `a318098221cac8f989016262ab3e23fd1e5d33949974e5155e8d3b40ef6c5f9f` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `d2a67176d2e8c92f8ffbd24d0e531052d5117cfbe25609f65f2fe83d602b6a07` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `08480c604793a2db823ac4ce8a7794f227173e5888dd5900bb837630553172d3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `86304a5a4fe8e33456280be3583dbb0b9be62ee03fe9606b6dad335049dda797` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `d5305a1f4d5038bb8f7ccca09ee03cccd09ce702c788352a80c20a3158e010dc` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `188d6f5b741f85570551ffd0f68d7705a9c50ebd57a11dfdf0838f26ef651474` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `7767101d7cbf23153e66ff3567c402bf8fd2948b8ac6e94a5f4f6d52378230c0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `ed8740cc7e04d1910bc9203c0009a3f31a67f928b1e4a4315b963c54e5c891a4` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `10b11f4c6f53237c0a941dd1b19321e6a2717b5c86cc2c23cc38391b7d914e5b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `d8661725900c137d15e9e878d778542d262b201ad4d53d85018c03a92b6f4e52` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `fbf6d856b5f3c98839d820f282cd5beffb2e880b64f105cf9cd3916eaba59ab7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `278f348058282af02702bd031f3dbdb85119ce374f3f9a19958e12d8a3c29d52` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md` | `4d0618770486d719fba5816be6e354895c940cc9a3f9d86f614eb899931bf811` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md` | `1a46bec0d23e42cf5171c9655e4f77f251f6636cf93f3c454f8ecbf0a84045b0` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_2.png` | `8c62f6161fb14be0e510004b6bec1117ec13e4c7134a4e1a23b1c32c06abe387` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra2/pose_3.png` | `06d554c4260698f550b5a0fdc1b477775552c39b10a533c009aeeb0a81f61a41` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/verify_out/views/extra3/pose_2.png` | `05907101b1bc3edd7adbd8256397b42f224516936db2cd7c6197cbc859dc9f31` |
