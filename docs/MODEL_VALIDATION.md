# MODEL_VALIDATION.md — GLB Model Validation Report

Generated: 2026-08-14. Method: three.js r0.185 `GLTFLoader` loaded in Node (file:// fetch shim) with `MeshoptDecoder` registered; geometry decoded and bounds computed; raw GLB JSON inspected for extensions, materials, textures, and hierarchy. Embedded hero textures were extracted and verified by direct decode (System.Drawing).

## Summary table

| Model | Loads | Size | Orientation | Animation/Joints | Textures | Ready |
|---|---|---|---|---|---|---|
| `robotic-arm.glb` (hero) | ✅ | **3.23 MB** (was 32.57 MB) | ✅ Y-up standing, 0.72×1.29×1.00 m | ⚠️ None — single static mesh | ✅ 3 embedded (2048²/1024²/1024²) | ✅ |
| `turtlebot3-burger.glb` | ✅ | 1.47 MB | ✅ Y-up, 0.138×0.226×0.240 m | ✅ `wheel_left`/`wheel_right` (Y), `lds` (Z) | ✅ 3 solid-color materials | ✅ |
| `unitree-go2.glb` | ✅ | 0.38 MB | ✅ Y-up, 0.574×0.570×0.543 m | ✅ FL/FR/RL/RR hip→thigh→calf→foot | ✅ 3 solid-color materials | ✅ |
| `px4-x500.glb` | ✅ | 1.28 MB | ✅ Y-up, 0.407×0.641×0.396 m | ✅ `rotor_0..3` groups (spin local Z) | ✅ 5 solid-color materials | ✅ |
| `c-elegans-neuron.glb` | ✅ | 1.09 MB | ✅ Y-up, 1.00×0.61×0.68 m, centered at origin | ⚠️ Static (morphology — intended) | ✅ 1 teal material | ✅ |
| `mediapipe-face-iris.glb` | ✅ | 0.02 MB | ⚠️ Y-up but huge scale 15.5×17.7×10.0 m (scale in R3F) | ⚠️ Static mesh (478-vert face) | ✅ 1 white material | ✅ (scale) |
| `gazebo/gazebo-hexagon-floor.glb` | ✅ | 0.002 MB | ✅ Y-up, 2.93×2.54×2.54 m | Static | ✅ 1 material | ✅ |
| `gazebo/gazebo-wall.glb` | ✅ | 0.002 MB | ✅ Y-up, 22.86×26.40×5.08 m | Static | ✅ 1 material | ✅ |
| `gazebo/gazebo-cafe-table.glb` | ✅ | 0.003 MB | ✅ Y-up, 0.91×0.78×0.91 m | Static | ✅ 1 material | ✅ |
| `gazebo/gazebo-trash_can.glb` | ✅ | 0.07 MB | ✅ Y-up, 0.57×0.74×0.64 m | Static | ✅ 1 material | ✅ |

## Meshopt compression support — CONFIRMED

All seven optimized models (`turtlebot3-burger`, `unitree-go2`, `px4-x500`, `c-elegans-neuron`, `mediapipe-face-iris`, gazebo props, and the hero `robotic-arm.glb`) use `EXT_meshopt_compression` + `KHR_mesh_quantization`. They were loaded in Node with `MeshoptDecoder` registered and decoded successfully → the compression stream is valid and the GLTFLoader must register `MeshoptDecoder` (already documented in ASSETS.md). `px4-x500` also declares `KHR_lights_punctual` (used, not required — harmless; three.js supports it). The hero additionally uses `KHR_texture_transform` (UV-quantization compensation, applied automatically) and `KHR_materials_specular`.

## Per-model details

### `robotic-arm.glb` (hero) — R3F-READY ✅ (optimized 2026-08-14)
- **Loads:** ✅ GLTFLoader succeeds. Material becomes **MeshPhysicalMaterial** via `KHR_materials_specular` (three.js-supported). The 3 embedded textures do not auto-decode under Node (blob: URL limitation of the Node `Image`), but were extracted and decoded directly from the final file: 2048² base color (500,958 B), 1024² metallic-roughness/occlusion (575,634 B), 1024² normal (2,232,758 B) — all valid PNGs. In a browser these decode normally.
- **Size:** **3.23 MB** (down from 32.57 MB; 90% reduction). Within the 2–5 MB target. Compressed with gltfpack 1.2 (`-kn -km -cc -mm`) + texture downscale (HighQualityBicubic).
- **Geometry:** 1 mesh, 1 primitive, **8,227 tris** (unchanged — index count byte-identical), 6,143 → 6,123 verts (20 duplicate verts welded; topology unaffected). Attributes complete: POSITION, NORMAL, TANGENT, TEXCOORD_0. Low-poly — ideal for the hero.
- **Orientation:** ✅ Y-up. Bounding box **0.724 × 1.286 × 1.000 m** (identical to original), center (−0.057, 0.759, 0.422). Real-world meter scale (≈1.29 m tall industrial arm), base sits near y≈0.12. Center it in R3F (`position={[0.06, -0.76, -0.42]}` or zero the mesh).
- **Joints/Animation:** ⚠️ **NONE.** Single welded mesh (`robolow`, Sketchfab FBX export) — no bones, no joints, no animations (0 anims, 0 skins, 6 nodes: `Sketchfab_model → … → RootNode → robolow → robolow_Hansrobottt2_svgBlinn1_0`). R3F suitability: ✅ as a **static** showcase hero. If joint-wise motion is required later, the parts must be split manually and pivots placed at joint positions (more work; recommend keeping it static).
- **UV/visual fidelity:** ✅ Verified by loading both files through GLTFLoader: after meshopt decode + dequantization + `KHR_texture_transform` (scale 15.94/15.93, offset 0.0012/0.0032), final sampled UVs are **U 0.0012–0.9970, V 0.0032–0.9984 — identical to the original** (0 UVs outside [0,1], no tiling). The transform is gltfpack's 12-bit UV-quantization compensation, not a visual change. Material features preserved: baseColorTexture, metallicRoughness+occlusion, normalTexture, `doubleSided`, `KHR_materials_specular` (specularFactor 0.1054).
- **Verdict:** ✅ Ready — static hero, MeshoptDecoder required at runtime.

### `turtlebot3-burger.glb`
Loads ✅, 1.47 MB. Y-up, 0.138×0.226×0.240 m (matches real Burger; LDS tower on top). Node hierarchy intact: `base_link` + `wheel_left`/`wheel_right` groups (rotate around local Y → spinning wheels) + `lds`/`lds_top` (rotate around Z → scanning). 3 solid-color `MeshStandardMaterial` (body/dark/orange). Ready.

### `unitree-go2.glb`
Loads ✅, 0.38 MB. Y-up, 0.574×0.570×0.543 m (real Go2 ≈ 0.5 m). Full leg hierarchy preserved: `FL/FR/RL/RR_hip → _thigh → _calf → _foot` (hip: X, thigh/calf: Y) — gait animation ready. 3 materials (go2_body/go2_leg/go2_foot). Ready.

### `px4-x500.glb`
Loads ✅, 1.28 MB. Y-up, 0.407×0.641×0.396 m. `base_link` (deck + 4 motor bases) + `rotor_0..3` groups (bell + prop) — spin the rotor group around local Z for prop animation. 5 materials (deck/arm/bell/prop). Ready.

### `c-elegans-neuron.glb`
Loads ✅, 1.09 MB. Y-up, **1.00×0.61×0.68 m, centered at origin** (normalized to max extent 1.0 — scale in R3F to taste). Single mesh, 82,548 tris (morphology kept). Teal material. No joints (static organelle — intended). Ready.

### `mediapipe-face-iris.glb`
Loads ✅, 0.02 MB. 478 verts / 906 tris, Y-up. ⚠️ **Model-space scale is 15.5×17.7×10.0 m and off-center** (center z = 2.575) — must be scaled down (e.g., to ≈ 0.2 m width) and re-centered in R3F. Single white `MeshStandardMaterial` (render as `meshBasicMaterial`/wireframe/points for landmarks). Ready after scaling.

### Gazebo props (`gazebo/*.glb`)
All load ✅ and match the original SDF dimensions: hexagon floor 2.93 m, wall 22.86 m, cafe table 0.91 m, trash can 0.57 m. Y-up, solid-color materials (textures intentionally not baked). Ready.

## No missing textures/materials
- All 5 standalone models + 4 gazebo props: every mesh has an assigned material; none reference external images (solid-color materials by design) → nothing can be "missing".
- Hero arm: all 3 texture slots (baseColor #0, metallicRoughness+occlusion #1, normal #2) reference valid, decodable embedded PNGs. ✅

## Recommendations before build
1. ✅ **DONE — `robotic-arm.glb` optimized** to 3.23 MB (textures 4096² → 2048²/1024², gltfpack `-kn -km -cc -mm`; UV sampling verified identical).
2. Register **MeshoptDecoder** for all converted GLBs (ASSETS.md already covers this).
3. In R3F: scale face model (~0.2 m), center the hero arm pose (`position={[0.06, -0.76, -0.42]}` or zero the mesh), scale neuron as needed.
