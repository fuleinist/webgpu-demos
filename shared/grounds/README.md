# `shared/grounds` — Raw WebGPU / WGSL Ground Library

Shared procedural ground shading, compute-baked mineral grain, and camera-following reactive footprint system for `webgpu-demos`.

## Provenance & License

Algorithms and material models are adapted for raw WebGPU / WGSL (zero Three.js, zero external assets, offline `file://`) from **GroundsJS** (Copyright 2026 Max Liebscher, Apache License 2.0 — see root [`NOTICE`](../../NOTICE)).

## Modules

- **`grounds.js`**: Plain JS + WGSL module designed to be concatenated directly by each world's `source/build.mjs` (minifying `/*wgsl*/` blocks with esbuild and staying well under the 150 KB single-file HTML limit).
  - **WGSL Bindings (`groundsLib`)**:
    - `@group(0) @binding(10) var groundGrain: texture_2d<f32>;` — 512×512 mipmapped `rgba8unorm` 3-scale mineral grain atlas (`R` pigment, `GB` signed slope, `A` roughness), baked once on GPU at startup.
    - `@group(0) @binding(11) var reactiveBed: texture_2d<f32>;` — camera-following `24 × 24 m` toroidal `rgba8unorm` footprint/track bed (`R` compressed depth, `G` raised rim, `B` trodden wear, `A` pooled moisture).
    - `@group(0) @binding(12) var<uniform> G: GroundUniforms;` — `track` (`originX, originZ, span, active`) and `env` (`wetness, prevWetness, wear, tier`).
  - **WGSL Helpers**:
    - `GroundSurface` struct (`colour`, `slope`, `rough`, `metal`, `ao`, `lit`, `depth`, `pores`)
    - `groundGrain3(p, d)` — 3-scale rotated grain (`0.20 m`, `0.355 m`, `1.56 m`) with distance fade
    - `groundCavities(&s, sunDir, n)` — low-sun joint/cavity occlusion (`LV <= 1`)
    - `groundWetness(&s, localWet)` — pore-before-film darkening, hollow specular film, and drying rim (`LV <= 1`)
    - `groundReveal(base, top, mask, edge)` — recess-first layer blending (`LV <= 1`)
    - `groundTrackAt(p)` & `groundTrackSlope(p)` — toroidal reactive footprint sampling & finite-difference rim normals
    - `groundWayDist(p, a, b)` — polyline path/corridor distance helper
  - **JS Runtime (`createGroundSystem`)**:
    - Bakes the grain atlas via compute + mip chain
    - Maintains the toroidal reactive bed (`512×512` on `LV=0`, `256×256` on `LV=1`, disabled `4×4` on `LV=2`)
    - Stamps alternating left/right boot imprints on-GPU as the walker moves (`WASD`) and exposes `surfaceAt(x, z, state)` + `stepPulse` for procedural footstep audio.
