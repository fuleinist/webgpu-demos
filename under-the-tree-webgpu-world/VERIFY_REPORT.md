# Under the Tree verification

## Change from the approved build

Only ch1 and ch139 use the larger valley. Both towns centre on (0, −700) in XZ.
Their radii are 460 and 470 m. The mountain ranges start at 700 m. The valley has a half-width of 1400 m.
Only ch1 draws the wall. The ring has 192 segments, a radius of 520 m and a height of 50 m.
The old collision check would stop the camera inside the new valley. The new wall lies outside the movement limits.

The original first view points about 71° west of −Z. A trial showed only the end of the wall on the right.
I treated the framing exception for ch1 and ch139 as permission to change view 1 in those chapters only.
The new eye is (15, 62, 72). It points at (14, 45.5, 0).
The three extra chapters retain (28, 21.85, 6) and (−1, 26.35, −4).
Views 2 to 6 and the tour keep their original coordinates. The tree heights remain 18, 20, 20, 26 and 42 m.

## Geometry and visibility

I used the map for district placement and the specified dimensions for the single ring.
I raised the central streets to 84 m in ch1 and 36 m in ch139.
The gate faces the hill. Its approach bends east. A second mesh keeps the original ridges in the extra chapters.

The centreline lies 700 − 520 = 180 m from the tree in XZ. The nearest wall vertex lies 173.513 m away.
Both exceed the 160 m minimum. The gate towers rise to 55 m.
The wide shadow map covers 1440 m in both early chapters. A 4096-pixel map gives 0.352 m per texel.
The close map retains 84 m of coverage. View 1 shows the buttress shadows and the shadow of the crown on the hill.

I projected the front eaves of each building through the view 1 camera onto 2560 columns.
In ch1 I counted only eaves above 55 m. Both the eye and those eaves clear the towers.
This conservative test excludes low roofs even away from the towers. In ch139 I counted all lots because the wall is absent.
The span includes gaps between the outer columns. Coverage counts the union of projected intervals.
This scene check measures horizontal extent. Some buildings hide others. The tree can obscure part of the city.

| Chapter | Buildings | Detailed / boxes | Eligible lots | Columns inclusive | Span | Coverage | Minimum |
|---|---|---|---|---|---|---|---|
| ch1 | 3083 | 1002 / 2081 | 1914 | 185–2364 | 85.16% | 85.16% | 55% |
| ch139 | 3227 | 1011 / 2216 | 3227 | 0–2559 | 100% | 100% | 55% |

## Profiles

Chromium used an NVIDIA GeForce RTX 3090 through ANGLE D3D11. WebGPU reported `nvidia ampere`.
The laptop and mobile profiles emulate screen size and quality on this GPU. The mobile screenshot uses twice the buffer dimensions.
Each profile includes six poses and six tour frames. GPU timestamps cover the scene through the composite.

| Profile | Tier | Buffer | Seconds | Samples | Mean ms | Limit ms | p99 ms | Max ms | Peak limit ms | RAF fps | Exit |
|---|---|---|---|---|---|---|---|---|---|---|---|
| desktop-gpu | 0 | 2560x1440 | 60.0 | 3609 | 3.590 | 11 | 6.948 | 8.507 | 16.7 | 60.0 | 0 |
| laptop | 1 | 1920x1080 | 60.0 | 3601 | 1.480 | 16.7 | 3.848 | 5.335 | 22 | 60.0 | 0 |
| mobile | 2 | 844x390 | 39.3 | 2356 | 0.294 | 33.3 | 0.310 | 0.524 | 50 | 60.0 | 0 |

Each runner writes `verify_out/<profile>/<profile>.log` and `verify_out/<profile>/verify_report.json`.
All averages and peaks passed. The final desktop run used the build with the original conifers in ch139.

## Captures

The chapter runs used view 1 at 2560 × 1440. Each log uses `verify_out/chapters/<slug>.log`.
The gallery uses 1600 × 900 JPEGs and a 1600 × 1350 tour strip.
Pillow measured sRGB bytes. Luma uses weights 0.2126, 0.7152 and 0.0722.

| Chapter | Mean RGB of PNG | PNG luma | Approved JPEG luma | New JPEG luma | Exit |
|---|---|---|---|---|---|
| [ch1](screenshots/chapter-ch1.jpg) | 37.78/73.94/83.57 | 66.95 | 74.41 | 67.12 | 0 |
| [ch139](screenshots/chapter-ch139.jpg) | 82.05/87.30/52.79 | 83.69 | 84.38 | 83.85 | 0 |
| [extra1](screenshots/chapter-extra1.jpg) | 191.84/174.21/135.34 | 175.15 | 175.38 | 175.33 | 0 |
| [extra2](screenshots/chapter-extra2.jpg) | 84.50/48.23/49.61 | 56.04 | 54.96 | 56.19 | 0 |
| [extra3](screenshots/chapter-extra3.jpg) | 193.77/204.53/180.79 | 200.53 | 200.74 | 200.68 | 0 |

### Extra chapters

Pillow compared each gallery JPEG with its counterpart in `../.tmp/snapshot_v1/screenshots/`.
The limit is 12 units per channel. Wind, clouds, smoke and fire can vary between captures.

| Chapter | Approved RGB | New RGB | Absolute difference |
|---|---|---|---|
| extra1 | 191.16/174.81/134.56 | 191.00/174.80/134.42 | 0.16/0.01/0.14 |
| extra2 | 80.95/47.84/48.95 | 83.71/48.77/48.71 | 2.76/0.93/0.24 |
| extra3 | 193.27/205.07/179.80 | 193.12/205.05/179.63 | 0.14/0.02/0.17 |

### Palette

The first elevated preview used the original light settings. The top bands measured 78/148/195 and 156/153/125.
The targets in WorldSpec are 63/131/165 and 68/85/60. Both differences exceeded 10 units.
I reduced the fog density from 0.004 to 0.00125 in ch1 and from 0.0028 to 0.00095 in ch139.
Exposure changed from 0.5 to 0.28 and from 0.53 to 0.34 respectively. The light colours stayed the same.
The table gives the final means for four equal bands. The landscape framing changes how much sky and grass each band contains.

| Chapter | Top | Upper middle | Lower middle | Bottom |
|---|---|---|---|---|
| ch1 | 50.77/100.16/145.45 | 33.60/62.06/87.21 | 35.01/72.77/58.50 | 31.74/60.77/43.13 |
| ch139 | 114.85/112.41/87.60 | 92.39/92.69/62.66 | 60.70/72.25/34.51 | 60.25/71.87/26.39 |
| extra1 | 167.31/150.88/112.24 | 195.19/178.42/144.91 | 184.31/166.32/126.55 | 220.55/201.22/157.66 |
| extra2 | 62.38/41.66/50.41 | 80.08/43.02/43.80 | 116.68/53.90/36.55 | 78.86/54.36/67.67 |
| extra3 | 231.07/232.89/229.55 | 198.08/205.86/196.62 | 152.12/169.04/137.74 | 193.81/210.33/159.25 |

## Checks and limitations

The first visual review flagged a flat valley, a narrow gate and an abrupt road bend.
I added low rises and groves beyond the hill, widened the gate and curved the approach.
The second review passed the updated ch1 poses and tour frames.
It noted a straight shading boundary behind the summit, thin highlights on wall joints and similar shapes in the distant groves.
The desktop review used the same ch1 geometry before the final restoration of conifers in ch139.

An early comparison exposed a change to vehicle parts. I restored the original vehicle function.
A separate check compared mesh bytes with the approved source. It used the same flat test field for both versions.
The tree, all three flower meshes, original valley and extra chapters matched.
The check also matched the six base poses, tour and tree heights. The new view 1 override applies separately.
An intermediate shader used a reserved name. I corrected the name before the final runs.

- The three profiles and five chapters reported zero page errors, WGSL errors and WebGPU validation warnings.
- Both builds returned 0. The second build reproduced all three SHA-256 values.
- The production page uses 58927 bytes against a 150000-byte limit. Gzip at level 9 gives 25933 bytes.
- The offline test returned 0. The source scan found no external references in the three pages.
- The controls and matching views each returned 0. The audit returned 0. All test thresholds retain their original values.
- Both STE linters returned 0 for README, WorldSpec and this report. They found zero hard violations.
- The patch adds no allocations to `render()` or `frame()`. It selects existing buffers. No test measured browser or GPU driver allocations.
- The worktree supplies the verifier. Chromium uses the specified cache.

The audit retains peak limits of 16.7, 22 and 50 ms. Laptop p99 must stay below or equal to 20 ms.
The minimum frame rates are 59.5, 59.5 and 30 fps. Each profile frame requires mean luma ≥ 5 and standard deviation ≥ 4.
Each chapter pair requires RGB distance above 15 and a luma difference of at least 7.

## Reproduction

Run the commands in Bash from `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world`.
The logs and measurements stay in `verify_out/`.

```bash
export HOME="$PWD" MSYS_NO_PATHCONV=1
export TMPDIR="$PWD/.tmp" TEMP="$PWD/.tmp" TMP="$PWD/.tmp"
export npm_config_cache="$PWD/.npm" npm_config_userconfig="$PWD/.npmrc"
export PLAYWRIGHT_BROWSERS_PATH='C:/Users/Nasal/AppData/Local/ms-playwright'
mkdir -p .tmp verify_out/desktop-gpu verify_out/laptop verify_out/mobile verify_out/chapters
cd source && npm run build:dev && npm run build && cd ..
sha256sum index.html dev.html readable.html > verify_out/first.sha256
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/desktop-gpu --profile desktop-gpu > verify_out/desktop-gpu/desktop-gpu.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/laptop --profile laptop > verify_out/laptop/laptop.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/mobile --profile mobile > verify_out/mobile/mobile.log 2>&1
for c in ch1 ch139 extra1 extra2 extra3; do
  NODE_OPTIONS='--import=./source/angle.mjs' node skill/scripts/verify_world.mjs --html dev.html --out verify_out/chapters/$c --profile desktop-gpu --poses 1 --skip-bench --query "chapter=$c" > verify_out/chapters/$c.log 2>&1
  echo "$c $?"
done
NODE_OPTIONS='--import=./source/angle.mjs' node source/test.mjs index.html > verify_out/test.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node source/controls.mjs > verify_out/controls.log 2>&1
NODE_OPTIONS='--import=./source/angle.mjs' node source/hours.mjs > verify_out/hours.log 2>&1
node source/audit.mjs verify_out/desktop-gpu verify_out/laptop verify_out/mobile > verify_out/audit.log 2>&1
ffmpeg -loglevel error -y -i verify_out/desktop-gpu/pose_%d.png -vf scale=1600:-2:flags=lanczos -q:v 2 screenshots/pose_%d.jpg
ffmpeg -loglevel error -y -i verify_out/desktop-gpu/fly_%d.png -vf 'scale=800:450:flags=lanczos,tile=2x3' -frames:v 1 -q:v 2 screenshots/flythrough-strip.jpg
for c in ch1 ch139 extra1 extra2 extra3; do
  ffmpeg -loglevel error -y -i verify_out/chapters/$c/pose_1.png -vf scale=1600:-2:flags=lanczos -q:v 2 screenshots/chapter-$c.jpg
done
cd source && npm run build:dev && npm run build && cd ..
sha256sum -c verify_out/first.sha256
```

### Measurements and lint

```bash
node --input-type=module <<'JS' | tee verify_out/geometry.log
import {readFileSync as read} from 'node:fs'
import {runInNewContext} from 'node:vm'
let code=['math','world'].map(n=>read('source/src/'+n+'.js','utf8')).join('\n')
runInNewContext(code+'\n('+measure.toString()+')()', {console,upload:m=>m})
function measure(){
 const [x,y,z,a,b,c]=valleyView,dir=unit([a-x,b-y,c-z]),right=unit(cross(dir,[0,1,0]))
 const dot=(u,v)=>u.reduce((t,n,i)=>t+n*v[i],0)
 const project=p=>{let q=sub(p,[x,y,z]);return .5+.5*dot(q,right)/dot(q,dir)/(.37*16/9)}
 let m=wall(),nearest=Infinity
 for(let i=0;i<m.n;i++)nearest=min(nearest,hypot(m.v[i*4],m.v[i*4+2]))
 console.log('wall vertices',m.n,'closest XZ',nearest,'axis',abs(townZ)-520)
 const hills=foothills()
 console.log('valley',hills.n,hills.k/3)
 const sweep=Mesh.prototype.sweep
 for(let ch of [0,1]){
  let detailed=0,boxes=0,spires=0,lots=0,columns=new Uint8Array(2560)
  Mesh.prototype.sweep=function(p,q,w,h,id){
   if(id===15)spires++
   if(id===undefined){
    let r=hypot(p[0],p[2]-townZ)
    if(r<=260)detailed++;else boxes++
    // Include only eaves whose sight line clears the 55 m towers at all depths.
    if(ch||q[1]>55){
     lots++
     let left=project([q[0]-h/2,q[1],q[2]+w/2]),right=project([q[0]+h/2,q[1],q[2]+w/2])
     columns.fill(1,max(0,Math.ceil(2560*left)),max(0,floor(2560*right)))
    }
   }
   sweep.call(this,p,q,w,h,id)
  }
  let m=town(ch),lo=columns.indexOf(1),hi=columns.lastIndexOf(1)
  console.log({ch,detailed,boxes,total:detailed+boxes,spires,vertices:m.n,triangles:m.k/3,lots,lo,hi,span:(hi-lo+1)/25.6,covered:columns.reduce((a,b)=>a+b)/25.6})
 }
}
JS
node --input-type=module <<'JS' | tee verify_out/preservation.log
import {readFileSync as read} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
function check(dir){
 const src=['math','world'].map(name=>read(dir+'/'+name+'.js','utf8')).join('\n')
 function digest(m){
  return createHash('sha256').update(m.b.subarray(0,16*m.n)).update(m.i.subarray(0,m.k)).digest('hex')
 }
 return runInNewContext(src+`
 const field=new Float32Array(N)
 ;[digest(tree()),mountains(false),city(field,2),city(field,3),city(field,4),
   ...[0,1,2].map(bloomMesh),JSON.stringify([POSES,FLY,heights])]
 `,{LV:0,digest,upload:digest})
}
const before=check('../.tmp/snapshot_v1/src'),after=check('source/src')
for(let i=0;i<after.length;i++){
 assert.equal(before[i],after[i])
 console.log(['tree','near valley','extra1','extra2','extra3','flowers 0','flowers 1','flowers 2','base views, tour and heights'][i],'match')
}
JS
python - <<'PY' | tee verify_out/palette.log
from pathlib import Path
from PIL import Image,ImageStat
def mean(im):
    return ImageStat.Stat(im.convert('RGB')).mean
def rgb(m):
    return '/'.join(f'{v:.2f}' for v in m)
def luma(m):
    return sum(a*b for a,b in zip(m,(.2126,.7152,.0722)))
for c in ('ch1','ch139','extra1','extra2','extra3'):
    file=Path(f'screenshots/chapter-{c}.jpg')
    old=mean(Image.open('../.tmp/snapshot_v1'/file))
    new=mean(Image.open(file))
    delta=[abs(a-b) for a,b in zip(old,new)]
    im=Image.open(f'verify_out/chapters/{c}/pose_1.png')
    m=mean(im)
    print(c, 'PNG',rgb(m),round(luma(m),2))
    print('JPEG',rgb(old),rgb(new),rgb(delta),round(luma(old),2),round(luma(new),2))
    print('bands',*[rgb(mean(im.crop((0,y,2560,y+360)))) for y in range(0,1440,360)])
    if c.startswith('extra'):
        assert max(delta)<=12
PY
for doc in README.md WorldSpec.md VERIFY_REPORT.md; do
  python "C:/Users/Nasal/AppData/Local/hermes/skills/writing/asd-ste100/scripts/ste-lint.py" "$doc"
  python "C:/Users/Nasal/.codex/skills/asd-ste100/scripts/ste-lint.py" "$doc"
done
```

## SHA-256

The table lists absolute paths and digests. It excludes this report at `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/VERIFY_REPORT.md`.
The changes cover the three pages, README, WorldSpec, this report, the 12 JPEGs and `world.js`, `shaders.js` and `main.js`.

| File | SHA-256 |
|---|---|
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/index.html` | `b63008fef4dcc99aa1caa5058ffa229b3317802085035c2d8d2bcd6c2aa5ea70` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/dev.html` | `937447c5942bbc6edc97e87d1a493b4dfa3d1c169dc8bea20d6947b095398a1c` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/readable.html` | `6c9773bb6edd5d30b8cbfadca3124e042158f9fa2598edf886aaa0467d7e8ec2` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/skill/scripts/verify_world.mjs` | `97e98897a64abae6fd2a44138d7c02a842005e95c84da2c9b990fba2f2516126` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/README.md` | `564c1625d2d9a8f32915183a77f1ca7247b761a5729db6e47001671d246bca10` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/WorldSpec.md` | `cd051478929e4c4757d8cac0e992bf769dc7d2bdbae969851143962d7535f875` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/angle.mjs` | `9a100136f0a79f913a1f498a6fcaab163b4bb2ed16c425d33c467a205fab6813` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/audit.mjs` | `0fbef6827cd42a61a603728abc1388c7664cabd14c8630a833805d1cc6555f12` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/build.mjs` | `d917e92b33cbcdc0ce913c9e955b6d675273f3ec1a1729e90283751f1ece1db8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/controls.mjs` | `f7669fd827653715b82ffe85568a326c76e207bc2e34e61cacc86bf0ca54f422` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/hours.mjs` | `c870be07363f788b76e40091f31009d099db4947eb472325b025b73fff9d8ff9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/package.json` | `3b91f4911b259e87cd360a99c6e3f8517a864a0f49a6b1668a8d65b87fc1f9b7` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/audio.js` | `af8dfbc8e444569b210c75fc6e247d116dd7694b2897da2b94f9fa249be917a9` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/dev.js` | `876e3076a5ee68b8b03d1a50a33d4937a92ee3f71fdcd836202697906de9de0d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/main.js` | `65bcd280859297215cdde3b15e5130a2c015dc54bc04773caaab50b3a0ade326` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/math.js` | `a7d13588707e77f3c326fe2a9c8018e98b4f4ab2ad766defc61493a91cd3c21e` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/quality.js` | `589dfe8a7e10f6e02d4496182b54264b10f998d9c005541773e43b5c51b28e56` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/shaders.js` | `e66f627f7cac65be0eaa56323c65e3d746eb2dbcdba3a8af9da188ab688b19c3` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/src/world.js` | `c699cd74d519ac7b82e824a924e37221515574c33113652d3608138d2541f5af` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/template.html` | `36d5f5fd085e7cba37fd4cdeb57f75f811127dbeeea599a7ed64594e14c2c23b` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/source/test.mjs` | `ec3c34d83ec7e41905fe3af13fdd64714174e2e3fbf0d16d93b356576bf3360a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch1.jpg` | `c06da3c312e86fd542f6a983e05ae2b611727a37b7c0e95dd9287ace0bca8801` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-ch139.jpg` | `270082834e6b21ad9eaff80f22e22f2e768cf926811266f3607af4ac4d4cdf6a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra1.jpg` | `29f759e26345a00f9cc8e629d3c4d012dcba62c059b0f550aa7e2ce5fdf8c05a` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra2.jpg` | `321ebbfd804c674d1fc094d59d38ddff49452b09d2e9e8e3a33ac4a0f1784d47` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/chapter-extra3.jpg` | `c2b3b1c37029adfa88972efd8e4e6877baee45cb4b7a7dcf69e2e8fe3762e5a6` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/flythrough-strip.jpg` | `dc8c65b60e3017615a211721e6c845cf209319706f7a76dc40fa9e14b4fcda9d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_1.jpg` | `c547649634ca9f888af5d9a71e24ae71db2f5ba74d3b457ccfe058b12b5fafd8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_2.jpg` | `b2808f5efec65cc4077c3fa55b0a5f48131c959f18b8f8f80390fba88e361d93` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_3.jpg` | `234fd09fdff87d4a6893e0b97b7424a372e30c97afd23a7232c3facbf8e073b8` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_4.jpg` | `0b2d63ddb3668d4abbe423da26ab82d2067b96178478eeabb349db841fbd5b5d` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_5.jpg` | `1b875650fdd439290de5c23488d52a85220a6fa7a18be30dcb4ae0dcb8ccc469` |
| `G:/dev/projects/webgpu-demos-under-the-tree/under-the-tree-webgpu-world/screenshots/pose_6.jpg` | `3b2217b761ef780394c1f8ee1cc91a35be4218e7917b55b39f51931ef9e1afad` |
