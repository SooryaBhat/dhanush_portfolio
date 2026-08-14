# ASSET_DOWNLOADS.md — Final Download & Conversion Report

Generated: 2026-08-14

## Summary table

| Asset | Downloaded | Format | License | Local path | Size (optimized) |
|---|---|---|---|---|---|
| Hero robot arm ("6 Axis Industrial Robot Arm") | ✅ (manual, then optimized) | GLB | CC BY 4.0 | `public/models/robotic-arm.glb` | **3.23 MB** (was 32.57 MB) |
| TurtleBot3 Burger | ✅ | GLB | Apache-2.0 | `public/models/turtlebot3-burger.glb` | 1.47 MB |
| Gazebo props (floor/wall/table/trash can) | ✅ | GLB + SDF + textures | Apache-2.0 | `public/models/gazebo/` | 2 KB – 76 KB |
| Unitree Go2 | ✅ | GLB | BSD-3-Clause | `public/models/unitree-go2.glb` | 0.38 MB |
| PX4 X500 quadrotor | ✅ | GLB | BSD-3-Clause | `public/models/px4-x500.glb` | 1.28 MB |
| C. elegans neuron (replacement) | ✅ | GLB | CC BY 4.0 | `public/models/c-elegans-neuron.glb` | 1.09 MB |
| MediaPipe face + iris mesh | ✅ | GLB | Apache-2.0 | `public/models/mediapipe-face-iris.glb` | 0.02 MB |
| Arecanut reference photos (×3) | ✅ | JPG | CC BY-SA 4.0 / 3.0 | `public/images/projects/arecasort/` | 2.25–5.17 MB |

## SUCCESSFULLY DOWNLOADED

| Asset | Source | License (verification method) |
|---|---|---|
| TurtleBot3 Burger meshes + URDF | `github.com/ROBOTIS-GIT/turtlebot3` (main) | Apache-2.0 (LICENSE file) |
| TurtleBot3 Gazebo world/model assets | `github.com/ROBOTIS-GIT/turtlebot3_simulations` (main) | Apache-2.0 (LICENSE file) |
| Unitree Go2 meshes + URDF | `github.com/unitreerobotics/unitree_ros` (master) | **BSD-3-Clause** (LICENSE file — note: NOT MIT as assumed in research) |
| PX4 X500 frame meshes + SDF | `github.com/PX4/PX4-gazebo-models` (main) | BSD-3-Clause (LICENSE file + repo metadata) |
| MediaPipe face model OBJ | `github.com/google-ai-edge/mediapipe` (master) | Apache-2.0 (LICENSE file) |
| C. elegans AVA neuron (adult nerve ring) | Zenodo record 5637219 (Zhen Lab) | CC BY 4.0 (Zenodo metadata) |
| Arecanut photos ×3 | Wikimedia Commons (Category:Areca nut) | CC BY-SA 4.0 / 3.0 (Commons API `extmetadata`) |

## FAILED / UNAVAILABLE

| Asset | Reason |
|---|---|
| C. elegans nervous system (Quanta Magazine, Sketchfab) | Model is **view-only** on Sketchfab (`isDownloadable: false`). No public download exists. |
| (hero robot arm — see NEEDS MANUAL ACTION) | API download requires OAuth. **RESOLVED 2026-08-14** — user downloaded manually; GLB optimized 32.57 MB → 3.23 MB (see MODEL_VALIDATION.md). |

Per user decision, the C. elegans section now uses an authentic single-neuron stand-in (`c-elegans-neuron.glb`, Zhen Lab / Witvliet et al. 2021, CC BY 4.0). The full 214-cell dataset is on Zenodo if a full nervous-system visualization is desired later.

## LICENSE COULD NOT BE VERIFIED

None. Every downloaded asset had its license verified from the LICENSE file, repository metadata, Commons API, or Zenodo metadata before use.

## NEEDS MANUAL ACTION

### Hero robot arm → `public/models/robotic-arm.glb`

Sketchfab's download API returns `HTTP 401` without a logged-in OAuth token, so this cannot be automated. The model is confirmed downloadable and CC BY 4.0.

**Steps to obtain it (one-time, ~2 minutes):**
1. Log in to https://sketchfab.com (free account).
2. Open: https://sketchfab.com/3d-models/6-axis-industrial-robot-arm-3ecc74c22c584b2b8295f17dedcdb89f
3. Click **Download 3D Model → glTF (.gltf + .bin)** (largest quality option).
4. Place the downloaded `.gltf`/`.bin` (or `.glb`) in `public/models/` as `robotic-arm.glb`.

**If you only get .gltf + .bin**, convert to a single GLB:
```
gltfpack -i model.gltf -o public/models/robotic-arm.glb -kn -km -cc -mm -si 0.8
```
(gltfpack v1.2 is already staged at `C:\Users\soory\AppData\Local\Temp\opencode\glbconv\gltfpack\gltfpack.exe`.)

**Or** drop the file anywhere and ask the assistant to convert/optimize it (target < 10 MB, minimal decimation — it is the hero asset).

**Attribution to display:** "6 Axis Industrial Robot Arm" by Jayson Stauffer, CC BY 4.0 — https://sketchfab.com/3d-models/6-axis-industrial-robot-arm-3ecc74c22c584b2b8295f17dedcdb89f

**DONE 2026-08-14:** GLB downloaded by user → textures downscaled (2048² base / 1024² MR / 1024² normal) → re-embedded → gltfpack `-kn -km -cc -mm` → **3.23 MB** at `public/models/robotic-arm.glb`. Geometry/material features preserved; final UV sampling verified identical to the original (see `MODEL_VALIDATION.md`).

---

## Connectome data sources (for a custom C. elegans visualization — NOT built yet, research only)

All verified live (HTTP 200 on 2026-08-14):

- OpenWorm / NemaNode — https://nemanode.org/
- WormWideWeb connectome explorer — https://wormwideweb.org/connectome/
- OpenWorm Connectome Toolbox — https://openworm.org/ConnectomeToolbox/
- buhrmann/elegans (browser connectome viz + raw data) — https://github.com/buhrmann/elegans
- Zhen Lab 3D neuron dataset (CC BY 4.0) — https://zenodo.org/record/5637219

## Conversion & optimization summary

| Step | Tool | Notes |
|---|---|---|
| STL/OBJ/DAE → GLB | three.js r0.185 `GLTFExporter` (Node script `convert.mjs`) | URDF/SDF transforms baked into node hierarchy; materials applied per part |
| Optimize | gltfpack v1.2 (`-kn -km -cc -mm`, `-si` per asset) | KHR_meshopt_compression + KHR_mesh_quantization; preserves named nodes |
| Validate | three.js `GLTFLoader` + MeshoptDecoder | node names, triangle counts, bounding boxes checked |

**Important for the build phase:** register `MeshoptDecoder` when loading GLBs in three.js/R3F (see `docs/ASSETS.md` → "Format & loading notes").

Sizes: all project models are **≤ 1.5 MB** except the hero at **3.23 MB** — all well under the 5–8 MB guidance.
