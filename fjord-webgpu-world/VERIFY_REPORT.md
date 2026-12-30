# Skarv verification

## Environment

I ran Bash in `G:/dev/projects/fjord-webgpu-world`. The machine had an RTX 3090 with 24,576 MiB.
Node reported v26.12.1. npm reported 11.20.0. Local Playwright 1.66.1 used cached Chromium 1260.
All three profiles use the same GPU. The laptop and phone profiles emulate viewports and quality settings.
These tests cannot establish performance, thermal behavior or memory limits on a physical phone or laptop.

## Reproduction

Run the commands in Bash from the workspace root. The local dependencies serve both the build and the read-only verifier.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP='G:/dev/projects/fjord-webgpu-world/.tmp' TMP='G:/dev/projects/fjord-webgpu-world/.tmp'
export npm_config_cache='G:/dev/projects/fjord-webgpu-world/.npm' npm_config_userconfig='G:/dev/projects/fjord-webgpu-world/.npmrc'
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp source/src verify_out/first verify_out/mobile verify_out/laptop
npm install --no-audit --no-fund --save-dev playwright esbuild pngjs
npm --prefix source run build:dev
npm --prefix source run build
node --check source/build.mjs
for f in source/src/*.js; do node --check "$f" || exit 1; done
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out --profile desktop-gpu
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop
node source/test.mjs index.html
node source/controls.mjs
node source/audit.mjs verify_out verify_out/mobile verify_out/laptop
grep -Eo 'https?://|//cdn|fetch\(|(src|href)=' index.html > verify_out/external_matches.txt
python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" WorldSpec.md
python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" VERIFY_REPORT.md
```

### Launch details

The unmodified runner selected SwiftShader in the initial adapter probe.
I used a Node preload to add two flags to the Chromium launch.
The final runs also remove `--disable-frame-rate-limit` to keep normal frame pacing during captures.
The loader leaves the profile, storage injection, keyboard events, screenshots, error collection and waits unchanged.
The effective flags follow.

```text
--enable-unsafe-webgpu
--enable-features=Vulkan,UseSkiaRenderer,WebGPUDeveloperFeatures
--ignore-gpu-blocklist
--enable-gpu
--use-angle=d3d11
```

The verifier serves the dev build on loopback. The offline checks load production from a file URL with networking disabled.
The benchmark uses fixed canvas dimensions. GPU timestamps span the ripple pass through the composite.
The browser frame rate counts animation callbacks over elapsed tour time.
The runner checks errors only. I checked timings and images separately.
The mobile runner waits about 37 seconds, so its report covers part of the 60-second tour.
Mobile screenshots use a device scale factor of two.

## Development checks and first review

* `pwd`, `ls`, `wc`, `which`, `node -v`, `npm -v` and `nvidia-smi --query-gpu=name,memory.total --format=csv` identified the workspace, tools and GPU.
* I read the skill, its references and the verifier. The available tools did not include Ruflo.
* npm installed five packages. It warned about the esbuild install script. The local build worked.
* Inline Playwright probes checked the default flags, D3D11 and full Chromium. D3D11 returned NVIDIA Ampere with timestamp support.
* I used Bash heredocs, Node replacements and sed for edits. I used grep, tail, file views and image inspection for diagnosis.
* The first `node source/test.mjs` exposed a reserved shader name, a missing attribute and an expression that needed parentheses.
* The next run found an invalid resolve target. Subsequent development captures reported zero errors.
* `node source/test.mjs .tmp/debug.html` isolated speckles and floating rocks. I rejected empty columns and rounded material indices.
* The first desktop command used `--out verify_out/first` and retained the frame limit override.
  It returned 0. The mean was 3.183 ms, P99 was 5.071 ms and maximum was 5.208 ms over 490 samples.
  The 8.2 samples/s value counted timestamp readbacks. It did not measure browser fps.
* `node source/audit.mjs verify_out/first` found 12 nonblack frames. The text scan also found a local variable named `src` in unminified JavaScript.
  I renamed it to remove the false positive.
* I gave each independent critic only the visual brief, six desktop poses and six tour frames.
  The first critic returned **FAIL** with 1 Critical, 5 Major and 1 Minor.

| Severity | Evidence | Change |
|---|---|---|
| Critical | Both falls stopped above bare shelves in poses 3–4 and fly 2–3 | Connected each lip to a turbulent pool and the next stream |
| Major | Dark grid on rock and snow in poses 2–4 and 6 | Offset noise octaves, rotated projections and sharpened distant peaks |
| Major | Repeated tree cutouts and faceted rocks in poses 2–4 | Varied crown shape and rooting, increased rock detail and buried bases |
| Major | Haze hid detail and spray formed bright discs in poses 1 and 3–6 | Reduced foreground haze and varied particle size, drift and opacity |
| Major | Broken suspenders, grass on planks and repeated bands in poses 1–2 and 6 | Increased cable diameter, adjusted the approaches and varied wood grain |
| Major | Reflection speckles in poses 2 and 4–6 | Filtered reflection samples and reduced distant wave amplitude |
| Minor | Cropped tower in pose 1 and angular birds in fly 2 | Moved the camera and reduced bird size |

## Scope

The production build uses raw WebGPU, WGSL, generated geometry, procedural textures and Web Audio.
The bridge uses a deck constraint and lateral limits. The terrain uses compressed collision bricks.
Free flight allows users to leave the walkway. Small props and cables have no individual collision shapes.
The renderer reuses application arrays, descriptors and submission lists. WebGPU still returns objects for commands, views and asynchronous mapping.
Timestamp callbacks create mapped views. I did not prove zero heap allocation with a heap trace.
The offline tests check audio activation and mute state. They do not grade audible quality.
I did not use a fallback renderer, external media, Git operations or changes to the skill.

## Second review

The second build passed the browser and timing gates. Both control and audit commands returned 0.
The second desktop capture and its timing summaries are in `verify_out/second/`. Its original report paths refer to the capture location.
Each row lists the mean, P99 and maximum GPU time in milliseconds.

| Profile | Mean | P99 | Max | Browser fps |
|---|---:|---:|---:|---:|
| Desktop | 5.495 | 6.988 | 8.294 | 60.0 |
| Laptop | 4.214 | 10.590 | 13.267 | 60.0 |
| Mobile | 3.408 | 11.281 | 13.329 | 60.0 |

The second critic returned **FAIL** with 0 Critical, 5 Major and 1 Minor.

| Severity | Evidence | Revision |
|---|---|---|
| Major | Hard waterfall edges and flat impact lines in poses 3 and 4 | Added irregular narrow streams, broken edges, turbulent spray, foam and spreading ripples |
| Major | Repeated tree silhouettes and detached details in poses 2–4 | Generated four crowns, added branch geometry and restricted placement on steep faces |
| Major | Repeated pointed ridges and soft cliffs in pose 6 | Varied relief, added glacial scoring and changed snow deposition |
| Major | Smooth suspension rods and missing fasteners in pose 2 | Added strand shading, collars, bolts, support plates and local joint shadows |
| Major | Bright mist stripe and excessive glare in poses 1 and 5 | Varied bank heights and reduced glare and near-field fog |
| Minor | Fine cable and foliage edges | Added variation to the foliage and retained multisampling on the upper tiers |


## Third review

The third build passed all three timing and error checks. The offline, controls and audit commands returned 0.
The desktop images and timing summaries are in `verify_out/third/`. The report paths describe the original capture location.

| Profile | Mean ms | P99 ms | Max ms | Browser fps |
|---|---:|---:|---:|---:|
| Desktop | 5.459 | 6.936 | 7.510 | 60.0 |
| Laptop | 3.787 | 9.310 | 14.522 | 60.0 |
| Mobile | 2.750 | 6.884 | 14.793 | 60.0 |

The third critic returned **FAIL** with 0 Critical, 5 Major and 1 Minor.

| Severity | Evidence | Revision |
|---|---|---|
| Major | Opaque waterfall sheets and circular spray in poses 3, 4 and 6 | Replaced separate curtains with continuous streams. Added a transparency pass for both views and darkened wet rock |
| Major | Detached dark rocks in pose 2 and fly 4–5 | Checked support under the footprint and limited rocks to low ground |
| Major | Broad branches and roots on steep faces in poses 3–4 | Narrowed and shortened branches and checked four neighboring sites before planting |
| Major | Rounded cliffs, seams and repeated peaks in poses 3–6 | Smoothed normal transitions and changed fractures, scoring and ridge profiles |
| Major | Weak local contrast and missing contact shadows in poses 1, 2 and 6 | Reduced mist near the camera and shaded clamps, posts and joints |
| Minor | Fine lines and grain in reflections | Retained distance filtering and the existing tier limits |


## Fourth review

All automated gates passed on the fourth build. The archive in `verify_out/fourth/` contains its desktop captures and timing summaries.

| Profile | Mean ms | P99 ms | Max ms | Browser fps |
|---|---:|---:|---:|---:|
| Desktop | 4.976 | 6.385 | 7.569 | 60.0 |
| Laptop | 4.368 | 8.131 | 11.614 | 60.0 |
| Mobile | 4.521 | 6.040 | 8.032 | 60.0 |

The fourth critic returned **FAIL** with 0 Critical, 5 Major and 2 Minor.

| Severity | Evidence | Revision |
|---|---|---|
| Major | White ribbons and a cropped stream in fly 4 | Split the flow into uneven groups. Reduced opacity and changed the route |
| Major | Narrow conifers on steep ground in poses 2–4 | Tested the gradient at each root. Varied the procedural crowns and branch size |
| Major | Rounded end ridge and repetitive rock marks in poses 1, 4 and 6 | Lowered the valley closure and added irregular fracture masks |
| Major | Plastic fittings and timber in pose 2 | Changed wood weathering, metal color, specular detail and cable contrast |
| Major | Foam around the quiet shoreline in poses 1, 3, 5 and 6 | Reduced shoreline foam and concentrated ripples at both pools |
| Minor | Cable aliasing | Adjusted the diameter and retained MSAA on High and Medium |
| Minor | Edge intrusion and cropped falls | Moved the two cascade views and five tour controls |

I used `mkdir -p` and `cp` to archive the earlier desktop results before replacing the current captures.
I repeated the build, syntax checks, grep, three profile commands, offline test, controls and audit after the last edits.
The development smoke tests used `node source/test.mjs` with no argument.


## Fifth review

The fifth build passed the automated checks. The archive in `verify_out/fifth/` contains the desktop frames and timing summaries.

| Profile | Mean ms | P99 ms | Max ms | Browser fps |
|---|---:|---:|---:|---:|
| Desktop | 5.453 | 6.849 | 11.106 | 60.0 |
| Laptop | 4.094 | 9.495 | 12.265 | 60.0 |
| Mobile | 3.889 | 11.131 | 11.792 | 60.0 |

The fifth critic returned **FAIL** with 0 Critical, 4 Major and 2 Minor.

| Severity | Evidence | Revision |
|---|---|---|
| Major | Parallel streams and a raised source in poses 3, 4 and 6 | Built a rock channel. Replaced ribbons with two transparent surfaces that span three drops |
| Major | Soft cliffs and green boulders in poses 2–4 | Added rock planes and a darker wet band. Reduced moss on boulders |
| Major | Blocky dark foliage in poses 2–4 | Reduced branch size, softened edges and increased reflected light |
| Major | Weak rail shadows and smooth fittings in pose 2 | Projected rail shadows onto the planks and varied plank height and surface wear |
| Minor | Stair steps on distant cables | Retained upper-tier MSAA and the existing cable dimensions |
| Minor | Tower slice in pose 5 and fly 1 | Moved the low camera and its nearest tour control |


## Sixth review

The fifth review covered an earlier build. After the interruption, both build commands returned 0.
I used `sha256sum index.html dev.html readable.html` and `sha256sum -c .tmp/pre.sha` to confirm identical outputs.
The desktop and mobile reports matched that build. I repeated the laptop and offline checks.
The tests passed. The archive in `verify_out/sixth/` contains the desktop images and timing summaries.

| Profile | Mean ms | P99 ms | Max ms | Browser fps |
|---|---:|---:|---:|---:|
| Desktop | 5.521 | 7.025 | 13.091 | 60.0 |
| Laptop | 3.644 | 7.992 | 13.111 | 60.0 |
| Mobile | 3.086 | 8.313 | 12.132 | 60.0 |

The isolated critic returned **FAIL** with 0 Critical, 4 Major and 1 Minor.

| Severity | Evidence | Action |
|---|---|---|
| Major | The right brace ended above the ground in pose 5 | Added a buried support and a crossbeam that joins the brace to the tower |
| Major | Trees formed rows, intersected rocks and had blunt crowns in poses 2–4 | Reserved root sites, varied spacing and tapered the canopy |
| Major | Grain, shadow streaks and repetitive cliff shading in poses 2 and 4 and fly 4 | Adjusted the shadow bias, rock color, normals and moss boundaries |
| Major | Uniform falls and spray in poses 3, 4 and 6 | Added wet ledges, varied flow width and opacity, and spread spray along the ledges |
| Minor | Faceted handrails and uniform clamps in pose 2 and fly 5 | Left unchanged as requested |

I repeated both builds, the three profiles, the offline and control tests, the image audit and the URL scan after these fixes.

## Seventh review (3 Major defects fixed)

Targeted the 3 Major defects reported by the isolated visual critic (M1 conifers, M2 lake, M3 waterfalls) without altering `WorldSpec.md` cameras, `snapshot_v6/`, `skill/`, or the 6 out-of-scope Minor items.

* **M1 — Conifer variety, shading & anti-aliasing**:
  * [world.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/world.js) (`pineTexture`, `scatter`): expanded crown atlas from 4 to 8 distinct alpine conifer variants (packed R = core occlusion, G = bough shade, B = species tint, A = feathered coverage), broadened scale variation with elevation taper and dual-noise grove clustering, switched crown cards to 3D crossed planes with sturdier trunk and fuller drooping branch whorls.
  * [main.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/main.js) (`bake`, `pipelines`): expanded `pine` atlas to `2048x1024` (`4x2` cells of `512x512`, 9 mip levels) and injected `A2C` (`AA > 1`) toggle for MSAA alpha-to-coverage on High/Medium vs crisp discard cutout on Low.
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`world`, `shadowFS`, `fs`): added uncorrelated per-instance hashes for variant, yaw, width, lean, colour tint, and brightness; removed the forced cone pinch and negative mip bias; added internal crown shading (height gradient, radial core AO, wrap diffuse, backlit translucency) and gentle distant fog softening.
* **M2 — Wind-rippled lake, reflection blur, plunge pools & shore gradient**:
  * [world.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/world.js) (`visibility`): expanded shore distance map from `D/8` to `D/26` with non-linear curve for smooth shoal-to-basin colour transition.
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`waves`, `waterFS`): added two scrolling rotated ripple layers plus capillary wind gusts and cat's-paw patch modulation; added radial outward gravity wave normals from both plunge pools; raised surface roughness and replaced 3-tap reflection sampling with a 9-tap anisotropic blur scaling with distance, falls proximity, and wind roughness; added turbulent plunge pool boil, broken lacy foam ring, subtle ripple wisps, and delicate shoreline meniscus; varied water body colour across deep indigo-slate centre, emerald-teal mid-basin, jade-turquoise shoals, and aerated plunge pools.
* **M3 — Multi-chute waterfalls, wet rock, irregular lip & spray**:
  * [world.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/world.js) (`falls`): added opaque bright core mesh (`cascadeCore`, material `12`) split into 2–3 distinct chutes per drop behind the translucent outer curtains (`m=5`), staggered irregular lip heights, and split particles into rising impact spray plumes and ballistic arcing droplets.
  * [main.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/main.js) (`landscape`, global): uploaded and drew `cascadeCore` inside the opaque `scenePipe`/`reflectionPipe` pass with depth-write before the alpha-blended `fallPipe` sheets.
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`density`, `world`, `fs`, `spray`): carved irregular rock sill teeth and overflow notches at the waterfall lips; added bounded dark wet-rock band with specular sheen and splash collar; shaded opaque multi-chute core (`m=12`) with fast vertical foaming streaks and impact boil; sharpened translucent curtain breakup (`m=5`) with uneven top lip mask; upgraded `spray` into sunlit billowing plumes and parabolic droplets.

### Bundle sizes

| Bundle | Raw bytes | Gzip bytes |
|---|---:|---:|
| `index.html` | 58,677 | 25,455 |
| `readable.html` | 70,760 | 28,668 |
| `dev.html` | 71,693 | 29,017 |

### Verification results

| Profile | Tier / Viewport | Duration / Samples | Avg ms | P99 ms | Max ms | Browser fps | Errors (console / page) |
|---|---|---|---:|---:|---:|---:|---|
| `desktop-gpu` | LV 0 / `2560x1440` | 60.0 s / 3603 | 5.008 | 6.045 | 8.317 | 60.0 | 0 / 0 |
| `laptop` | LV 1 / `1920x1080` | 60.0 s / 3602 | 3.540 | 7.936 | 13.028 | 60.0 | 0 / 0 |
| `mobile` | LV 2 / `844x390` | 39.2 s / 2354 | 2.909 | 5.016 | 10.708 | 60.0 | 0 / 0 |

* `npm --prefix source run build` & `build:dev`: exit 0.
* `node --check source/src/*.js`: exit 0 for all 7 modules.
* `node source/test.mjs index.html`: exit 0 (`ready 2627`, `1280 x 720`, `5.28 ms`, `60 fps`, `menu true`, `errors 0`).
* `node source/controls.mjs`: exit 0 (tier switch, crash recovery, pointer lock, keyboard, touch, menu, offline all OK).
* `node source/audit.mjs verify_out verify_out/mobile verify_out/laptop`: exit 0, all 12 frames non-black per profile, zero external references across all 3 HTML bundles.
* External URL regex scan on `index.html`: 0 matches.

## Eighth review (Round 2: cliff rock Major + Minor items 2–5)

Addressed the final remaining Major defect (smooth low-poly cliff rock in near shots) plus Minor items 2–5 without modifying `snapshot_v6/`, `snapshot_v7/`, `skill/`, `WorldSpec.md`, base SDF resolution, or shadow-pass cost.

* **Major 1 — Near-shot cliff rock strata, cracks, triplanar bump & moss breakup**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`fs`): reduced flat triangle-facet mixing (`0.37 → 0.08`) and saved smooth geometry normal `nBase` before bump perturbation; added tilted metamorphic strata bands (`bed`, `strata`, `strataLip`), multi-scale Voronoi crack masks (`crackMacro`, `crackMid`, `crackFine`), and scale-invariant screen-space height-gradient bump mapping from strata + macro/mid rock (`hMacro`, `bumpStr` `0.34→0.08`); added Nyquist-tuned second detail scale (`h` `0.22`, `micro` `0.36`) with roughness and subtle quartz/mica micro-glint; rebuilt moss mask from smooth `nBase.y` with sharp noise-broken ledge thresholding (`smoothstep(0.54, 0.72, ...)`).
* **Minor 2 — Waterfall ledge widening/breakup & vertical velocity streaks**:
  * [world.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/world.js) (`falls`): fanned outer curtain width outward below each drop shelf (`+0.24 * t`).
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`fs`, `m=12`, `m=5`): added post-ledge turbulence/widening zones (`ledgeBreak`, `ledgeFan`) and stronger vertically stretched flow streaks.
* **Minor 3 — Noise-feathered plunge-pool foam & radial outflow streaks**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`waterFS`): added polar-angle outflow streaks (`outFlow`, `outStreak`) and two-octave noise border warping (`edgeWarp`, `fineFoam`) replacing the smooth circular foam edge.
* **Minor 4 — Higher-contrast water reflections & finer ripple scale**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`waterFS`): added a second finer scrolling ripple layer (`fine` at `0.74` scale), raised grazing Fresnel sky reflectance (`graz = pow(1. - ndv, 3.8)`), boosted grazing reflection contrast (`mix(1.0, 1.26, graz)`), and tightened calm-patch blur radius (`0.0032→0.0115`).
* **Minor 5 — Limit tree placement to non-cliff slopes**:
  * [world.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/world.js) (`scatter`): replaced the single-voxel vertical gradient check with a central-difference 3D surface normal slope cap (`ny >= 0.78`, `~38.7°` max), tightened root-neighbor drop (`-0.25`), and added a wider `±2` voxel cliff-edge clearance check (`edge <= 0.35`).

### Cliff detail comparison vs `v7` (mean Sobel-free pixel gradient magnitude)

| Region | `v7` | Round 2 (`v8`) | Delta |
|---|---:|---:|---:|
| `pose_6` left cliff | 2.40 | 4.98 | +107% |
| `pose_6` right cliff | 7.57 | 17.79 | +135% |
| `pose_4` cliff face | 8.01 | 20.01 | +150% |
| `pose_3` left cliff | 2.56 | 5.02 | +96% |

### Bundle sizes

| Bundle | Raw bytes | Gzip bytes |
|---|---:|---:|
| `index.html` | 60,767 | 26,251 |
| `readable.html` | 73,668 | 29,884 |
| `dev.html` | 74,601 | 30,234 |

### Verification results

| Profile | Tier / Viewport | Duration / Samples | Avg ms | P99 ms | Max ms | Browser fps | Errors (console / page) |
|---|---|---|---:|---:|---:|---:|---|
| `desktop-gpu` | LV 0 / `2560x1440` | 60.0 s / 3609 | 4.646 | 6.478 | 7.065 | 60.0 | 0 / 0 |
| `laptop` | LV 1 / `1920x1080` | 60.0 s / 3601 | 3.206 | 5.896 | 16.166 | 60.0 | 0 / 0 |
| `mobile` | LV 2 / `844x390` | 39.1 s / 2347 | 1.636 | 6.263 | 11.333 | 60.0 | 0 / 0 |

* `npm --prefix source run build` & `build:dev`: exit 0.
* `node --check source/src/*.js`: exit 0 for all 7 modules.
* `node source/test.mjs index.html`: exit 0 (`ready 2324`, `1280 x 720`, `2.46 ms`, `60 fps`, `Sound off`, `menu true`, `errors 0`).
* `node source/controls.mjs`: exit 0 (tier switch, crash recovery, pointer lock, keyboard, touch, menu, offline all OK).
* `node source/audit.mjs verify_out verify_out/mobile verify_out/laptop`: exit 0, all 12 frames non-black per profile, zero external references across all 3 HTML bundles.
* External URL regex scan on `index.html`: 0 matches.

## Ninth review (Round 3 final: near-shot cliff micro-detail, cascade lip, water moire)

Addressed the final Major defect (near-shot cliff faces in poses 2, 5, 6) and Minor items 1–3 without modifying `snapshot_v6/`, `snapshot_v7/`, `snapshot_v8/`, `skill/`, `WorldSpec.md`, base SDF resolution, or shadow-pass cost.

* **Major — Near-shot cliff micro-detail, two-scale strata, moss depth**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`fs`, `m==1 || m==7 || m==8`): dropped flat triangle-facet mixing (`0.08 → 0.02`); added a second higher-frequency tilted strata layer (`bed2`, `strata2`) and distance-gated fine/micro Voronoi cracks (`crackMicro` via `micro.a`, `nearDetail`); folded `strata2`, `crackFine`, and `micro.g` into `hMacro` screen-space height-gradient bump (`bumpStr` `0.38→0.09`); added velvety moss normal mapping (`mossN`), deep-peat/mid-moss/golden-lichen colour variation (`mDeep`/`mMid`/`mTip`), and soft overhanging edge contact AO (`mossRimAO`).
* **Minor 1 — Dark angular block inside cascade (pose 3)**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`density`): removed `notchLow`, pulled `notchMid` (`a-64.5`), `sill1` (`a-54.8`, half-size `10.0, 4.0, 2.2`), and `sill2` (`a-64.8`, half-size `8.2, 4.0, 2.6`) back behind the falling chutes, and softened `smin` blend radius (`1.15 → 2.2`). The large dark wedge shrank to a thin dark wet-rock lip sliver in `pose_3` (the remaining edge comes from the base `lips[0]` step shelf `max(l.x - a, y - l.y)`).
* **Minor 2 — Flat water in pose 2 & foreground ripple moire in pose 6**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`waterFS`): replaced periodic aligned scales with domain-warped (`uvWarp`) irrational-scale rotated layers (`0.039`, `0.097` at `37°`/`113°`); replaced un-mipmapped `0.74` fine lookup with distance-faded Nyquist-safe `0.14` (`cap`) and `0.21` (`fine`) layers to eliminate foreground moire; raised ripple amplitude floor (`mix(0.26, 0.135, ...)`) and low-angle grazing Fresnel (`pow(1. - ndv, 3.2)`, `mix(0.06 + 0.92 * graz, ...)`).
* **Minor 3 — Waterfall streak contrast**:
  * [shaders.js](file:///G:/dev/projects/fjord-webgpu-world/source/src/shaders.js) (`fs`, `m==12` & `m==5`): sharpened velocity-streak contrast (`pow(streak, 1.42)`, deeper trough `deepC`, tighter `gap`/`channels` thresholds).

### Bundle sizes

| Bundle | Raw bytes | Gzip bytes |
|---|---:|---:|
| `index.html` | 61,690 | 26,544 |
| `readable.html` | 74,711 | 30,219 |
| `dev.html` | 75,644 | 30,566 |

### Verification results

| Profile | Tier / Viewport | Duration / Samples | Avg ms | P99 ms | Max ms | Browser fps | Errors (console / page) |
|---|---|---|---:|---:|---:|---:|---|
| `desktop-gpu` | LV 0 / `2560x1440` | 60.0 s / 3604 | 4.740 | 7.203 | 9.026 | 60.0 | 0 / 0 |
| `laptop` | LV 1 / `1920x1080` | 60.0 s / 3590 | 3.787 | 6.567 | 8.913 | 59.8 | 0 / 0 |
| `mobile` | LV 2 / `844x390` | 39.3 s / 2355 | 3.117 | 7.923 | 12.991 | 60.0 | 0 / 0 |

* `npm --prefix source run build` & `build:dev`: exit 0.
* `node --check source/src/*.js`: exit 0 for all 7 modules.
* `node source/test.mjs index.html`: exit 0 (`ready 2506`, `1280 x 720`, `4.07 ms`, `60 fps`, `Sound off`, `menu true`, `errors 0`).
* `node source/controls.mjs`: exit 0 (tier switch, crash recovery, pointer lock, keyboard, touch, menu, offline all OK).
* `node source/audit.mjs verify_out verify_out/mobile verify_out/laptop`: exit 0, all 12 frames non-black per profile, zero external references across all 3 HTML bundles.
* External URL regex scan on `index.html`: 0 matches.



## Final acceptance of Skarv v9

Codex built the world through v6. Antigravity CLI (`gemini-helium-high`) revised the conifers, water and waterfalls in round 1 (v7). Round 2 (v8) changed the cliff material, ledges, foam, reflections and scatter limits. Round 3 (v9) refined the near rock, the west cascade and the water ripples. Codex then reviewed the v6 to v9 changes and ran the acceptance tests.

### Code review and corrections

- The six `vec4f` uniforms still occupy 96 bytes. The reflected camera uses the negative sign in `f.w`. The bind groups and the shadow depth pass still match their shaders. The opaque cascade draws before the transparent water sheets in both views.
- The eight pine variants use a 2048 × 1024 RGBA atlas with nine mip levels. This adds about 2.67 MiB over v6. The existing tier limits, shadow sizes, dynamic resolution and scatter seeds remain in effect. The changes add no JS work to the frame loop. This review did not measure browser heap allocations.
- The near rock showed a two-pixel grid. I moved the fine height derivatives outside the conditional and limited the slope smoothly. In two fixed crops of pose 4, the fraction of pixels with a green-channel jump above 60 fell from 6.1% and 6.8% to about 1% each in the isolated test.
- The first acceptance critic found **0 Critical, 3 Major and 1 Minor** after that correction. The Major findings were broken pine silhouettes, uniform dark cracks and grass bands, and hard cascade edges with a gap at the lower ledge. The shaded tower and cable contrast was Minor. I left it unchanged.
- I rounded the interpolated pine index before atlas lookup in the main and shadow shaders. I bounded the foliage mip level and used a cutout for the single-sample reflection. I varied fracture contrast and moss coverage, softened the chute edges, reduced the bright droplets and overlapped the water at the shelves.
- The second acceptance critic found **0 Critical, 4 Major and 1 Minor**. The critic flagged squared waterfall ends, repeating cliff patterns, detached pine crowns and an unbroken bright shoreline. Faceted bridge rails and regular fittings were Minor. I left the bridge unchanged.
- I varied the chute widths and paths, added breakup and spray at the waterline, and confined shore foam to areas near the falls. I reduced distant crack contrast, varied moss boundaries and filled gaps in the pine branches. These edits use the existing meshes, shaders and particle counts.
- The third acceptance critic reported **0 Critical, 4 Major and 1 Minor**. The findings covered regular cascade seams and rings, blunt treetops, repetitive rock and snow bands, and bright sky and haze. The bridge finish remained Minor. I varied stream coverage, reduced the regular foam and cliff bands, tapered the pine leaders, seated shoreline boulders more deeply and adjusted the existing sky and fog terms.
- `source/src/shaders.js` and `source/src/world.js` contain the acceptance changes. I left `main.js`, the six cameras, the 60-second spline, audio, controls, snapshots, skill and WorldSpec unchanged.

### Measurements and scope

I reran the original v9 before editing. It produced the supplied 61,690-byte production file size (26,544 bytes gzip). All profiles passed at 60 fps. The original desktop, laptop and mobile averages here were 5.626, 4.164 and 3.967 ms. The supplied averages were 4.740, 3.787 and 3.117 ms. The difference was present before the acceptance edits. A separate desktop comparison alternated original and slope-corrected builds in A/B/B/A order. It measured 75 frames each at poses 1, 2, 4 and 6 per run. The means were 5.297 and 5.225 ms respectively. This comparison isolates only the slope change. The cause of the difference from the supplied baseline is unconfirmed.

A Node fixture ran the real scatter and waterfall generators twice per tier on a flat 5 m test field with GPU uploads stubbed out. The placement counts were 15,962, 7,982 and 3,992. Each lower tier retained a subset of the higher tier. The waterfall geometry and spray data matched across all runs. This checks seeded generation on the fixture. It does not establish identical rendering on different GPUs.

One intermediate laptop run (62,505-byte production build) missed the 20 ms p99 gate. The average was 14.870 ms, p99 was 25.956 ms and maximum was 34.136 ms at 58 fps. The script exited 0 because its exit status checks errors. I checked the numbers separately. During the subsequent controls test, `nvidia-smi` showed 100% GPU use and 23,758 MiB in use system-wide. A later sample showed 13% use. These samples cannot identify the cause of the outlier. The table below records the full rerun after the last edits.

### Final gate results

| Profile | Tier and resolution | Time / samples | Avg ms | P99 ms | Max ms | RAF fps | Console / page errors |
|---|---|---|---:|---:|---:|---:|---:|
| desktop-gpu | LV0 2560x1440 | 60.0 s / 3608 | 7.229 | 9.199 | 17.183 | 60.0 | 0 / 0 |
| desktop-gpu repeat | LV0 2560x1440 | 60.0 s / 3601 | 7.097 | 9.341 | 11.681 | 59.9 | 0 / 0 |
| laptop | LV1 1920x1080 | 60.0 s / 3610 | 4.435 | 6.308 | 7.225 | 60.0 | 0 / 0 |
| mobile | LV2 844x390 | 39.2 s / 2351 | 1.378 | 1.613 | 2.015 | 60.0 | 0 / 0 |

The desktop maximum of 17.183 ms exceeded the 16.7 ms cap by 0.483 ms. I repeated the desktop command on the same build with `--out verify_out/desktop-repeat` and ran `node source/audit.mjs verify_out/desktop-repeat`. Both commands exited 0. The repeat passed the desktop timing limits. All 12 additional frames passed the image audit. The first run remains a recorded miss. The laptop and mobile results met their budgets. The RTX 3090 ran all three profiles. The laptop and mobile profiles emulate the viewport and tier. These results do not establish physical device frame rates, thermals or memory use.

| File | Raw bytes | Gzip bytes at level 9 |
|---|---:|---:|
| `index.html` | 62,686 | 26,959 |
| `dev.html` | 76,769 | 31,039 |
| `readable.html` | 75,836 | 30,689 |

I used the environment and verification commands in Reproduction. I did not repeat the installation steps.

- Both `npm --prefix source run build` and `npm --prefix source run build:dev` exited 0. Each of the seven `node --check` calls passed.
- All three `verify_world.mjs` commands exited 0 with the `source/angle.mjs` preload and D3D11. The verifier recorded zero console errors, page errors or WebGPU, WGSL and validation messages. No device loss or memory failure occurred.
- `node source/test.mjs index.html` exited 0. The offline menu appeared after startup. The log recorded `ready 2428`, 1280 × 720, 4.07 ms, 60 fps, sound off and zero errors.
- `node source/controls.mjs` exited 0. Pointer lock, keyboard, touch, menu, quality selection, simulated crash recovery and offline checks passed. I did not force a real GPU crash.
- `node source/audit.mjs verify_out verify_out/mobile verify_out/laptop` exited 0. All 36 images had non-black content. The audit found no external references in any bundle.
- `grep -Eo 'https?://|//cdn|fetch\(|(src|href)=' index.html | sort -u` printed nothing. The exit codes were 1 for grep (no matches) and 0 for sort.
- The current screenshots, logs and JSON reports are in `verify_out/`, `verify_out/mobile/` and `verify_out/laptop/`. The final run replaced earlier captures in those directories.

### Visual acceptance

The supplied v9 review reported **PASS with 0 Critical, 0 Major and 5 Minor** before the acceptance edits. Only the counts were in the brief. The original review file was outside the permitted workspace, so I could not verify the five descriptions. The observations below come from the independent review of the rebuilt captures.

**Acceptance decision — REJECT.** The last isolated critic reviewed all six desktop poses and all six fly-through frames at 2560 × 1440. The result was **FAIL with 0 Critical, 3 Major and 3 Minor**. The bridge is clear in poses 1, 2, 5 and 6 and flight frames 1, 4, 5 and 6. Both cascades, low fog, water reflections and distant peaks are present. Still images cannot establish motion continuity or shimmer.

| Severity | Views | Remaining finding |
|---|---|---|
| Major | Poses 3, 4, 6 and fly 1–3, 6 | Bright ribbons and angular seams remain at the cascade ledges. Strands cross the skyline in fly 2. Pool rings still look regular. |
| Major | Poses 2, 4, 6 and fly 3–6 | Cliffs look rounded, snow repeats across ridges and some boulders appear fixed to steep faces. |
| Major | Poses 2–4 and fly 2, 3, 5 | Near pines have flat, serrated branch layers and visible trunk strips across the crowns. |
| Minor | Pose 2 and fly 5 | Handrails and clamps show facets and limited surface variation. |
| Minor | Poses 1, 3, 5 and fly 1, 2 | Low contrast on the shaded bank makes the shafts hard to distinguish. |
| Minor | Fly 1 and 4 | The frame crops the towers in fly 1 and the summit in fly 4. |

The targeted changes did not clear the three recurring visual findings. I stopped at the requested scope for minimal corrections. I did not replace the terrain, tree or waterfall geometry systems, change the cameras or address the Minor items.
