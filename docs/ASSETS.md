# ASSETS.md — Attribution & Source Record

Every asset in this project, with its source, license, author, attribution requirement, conversion and optimization details.

> **License correction from ASSET_RESEARCH.md:** `unitreerobotics/unitree_ros` is **BSD-3-Clause** (verified against its LICENSE file), not MIT.

---

## 1. Hero robot arm — `public/models/robotic-arm.glb` ✅ READY

| Field | Value |
|---|---|
| Asset | "6 Axis Industrial Robot Arm" |
| Author | Jayson Stauffer |
| Source | Sketchfab — https://sketchfab.com/3d-models/6-axis-industrial-robot-arm-3ecc74c22c584b2b8295f17dedcdb89f |
| License | CC BY 4.0 (verified via Sketchfab API: `license.slug = "by"`, url `creativecommons.org/licenses/by/4.0/`) |
| Downloadable | Yes (`isDownloadable: true`) but Sketchfab API requires OAuth → **manual download required** |
| Attribution | "6 Axis Industrial Robot Arm" by Jayson Stauffer, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Conversion | ✅ done 2026-08-14 — downloaded GLB (32.57 MB), textures downscaled (2048² base / 1024² MR+occlusion / 1024² normal), re-embedded, gltfpack re-compressed → **3.23 MB** |
| Optimization | gltfpack `-kn -km -cc -mm`; textures resized with HighQualityBicubic. Geometry/material features preserved (see MODEL_VALIDATION.md) |
| Status | ✅ **READY** — static hero, single welded mesh (no joints), MeshoptDecoder required |

---

## 2. TurtleBot3 Burger — `public/models/turtlebot3-burger.glb`

| Field | Value |
|---|---|
| Asset | TurtleBot3 Burger robot (visual) |
| Author | ROBOTIS (Open Source Control, Inc.) |
| Source | https://github.com/ROBOTIS-GIT/turtlebot3 (branch `main`) |
| Files used | `turtlebot3_description/meshes/bases/burger_base.stl`, `meshes/wheels/left_tire.stl`, `meshes/wheels/right_tire.stl`, `meshes/sensors/lds.stl`, `urdf/turtlebot3_burger.urdf` |
| License | **Apache-2.0** (verified LICENSE, branch `main`) |
| Attribution | ROBOTIS — TurtleBot3, Apache-2.0, https://github.com/ROBOTIS-GIT/turtlebot3 |
| Conversion | STL (mm) → scaled ×0.001, parts positioned per `turtlebot3_burger.urdf` joint origins; materials per URDF colors (base `light_black`, wheels `dark`, LDS `dark`, accent orange) |
| Hierarchy preserved | `base_link` / `wheel_left` / `wheel_right` / `lds` / `lds_top` (wheels spin around Y, LDS around Z) |
| Optimization | gltfpack `-si 0.5 -cc -mm`; final **1.47 MB** |

---

## 3. Gazebo environment (TurtleBot3) — `public/models/gazebo/*`

| Field | Value |
|---|---|
| Asset | Gazebo-style world props: hexagon arena floor, walls, cafe table, trash can + DQN/world SDF layouts + textures |
| Author | ROBOTIS |
| Source | https://github.com/ROBOTIS-GIT/turtlebot3_simulations (branch `main`), `turtlebot3_gazebo/models/` |
| License | **Apache-2.0** (verified LICENSE) |
| Files | `turtlebot3_world/meshes/hexagon.dae`, `meshes/wall.dae`, `model.sdf`; `turtlebot3_dqn_world/goal_box|inner_walls|obstacle1|obstacle2/model.sdf`, `textures/wood.png`; `turtlebot3_house/cafe_table/meshes/cafe_table.dae`, `materials/textures/Maple.jpg`, `first_2015_trash_can/meshes/trash_can.dae`, `textures/bricks.png` |
| Attribution | ROBOTIS — turtlebot3_simulations, Apache-2.0, https://github.com/ROBOTIS-GIT/turtlebot3_simulations |
| Conversion | DAE → GLB, DAE internal images stripped, flat materials (floor dark grey, walls light grey, table wood-brown, trash can grey) |
| Optimization | gltfpack `-cc -mm`; sizes 2 KB – 76 KB |
| Notes | SDF files retained as exact world-layout reference (wall/obstacle positions). Textures kept for future material baking. |

---

## 4. Unitree Go2 — `public/models/unitree-go2.glb`

| Field | Value |
|---|---|
| Asset | Unitree Go2 quadruped (visual, full leg hierarchy) |
| Author | Unitree Robotics (HangZhou YuShu TECHNOLOGY CO., LTD.) |
| Source | https://github.com/unitreerobotics/unitree_ros (branch `master`), `robots/go2_description/` |
| Files used | `urdf/go2_description.urdf`, `dae/{base,hip,thigh,thigh_mirror,calf,calf_mirror,foot}.dae`, `xacro/materials.xacro` |
| License | **BSD-3-Clause** (verified LICENSE; NOT MIT as initially assumed) |
| Attribution | Copyright (c) 2016–2022 Unitree Robotics, BSD-3-Clause, https://github.com/unitreerobotics/unitree_ros |
| Conversion | DAE → GLB (auto Z-up→Y-up), parts assembled per URDF joint origins; materials from materials.xacro (dark grey-blue body, black feet) |
| Hierarchy preserved | `base` → `FL/FR/RL/RR_hip` → `_thigh` → `_calf` → `_foot` groups → **joint animation ready** (hip: X, thigh/calf: Y) |
| Optimization | gltfpack `-si 0.35 -cc -mm`; final **0.38 MB** |

---

## 5. PX4 X500 quadrotor — `public/models/px4-x500.glb`

| Field | Value |
|---|---|
| Asset | X500 v2 drone frame (base + 4 rotor groups) |
| Author | PX4 Autopilot contributors |
| Source | https://github.com/PX4/PX4-gazebo-models (branch `main`), `models/x500_base/` |
| Files used | `model.sdf`, `meshes/NXP-HGD-CF.dae`, `meshes/5010Base.dae`, `meshes/5010Bell.dae`, `meshes/1345_prop_ccw.stl`, `meshes/1345_prop_cw.stl`, `LICENSE` |
| License | **BSD-3-Clause** (verified LICENSE + repo metadata) |
| Attribution | Copyright (c) 2022, PX4 Autopilot for Drones, BSD-3-Clause, https://github.com/PX4/PX4-gazebo-models |
| Conversion | DAE/STL → GLB, assembled per `model.sdf` poses (deck rpy π, motor bases rpy −0.45, rotors at ±0.174/±0.174/0.06). CF deck texture **not embedded** (kept file size low); dark-metal materials used. Textures `CF.png`, `nxp.png`, `rd.png` retained in source. |
| Hierarchy preserved | `base_link` (deck + 4 motor bases) + `rotor_0..3` (bell + prop) → **rotor spin animation ready** (rotate rotor group around local Z) |
| Optimization | gltfpack `-si 0.5 -cc -mm`; final **1.28 MB** |

---

## 6. C. elegans neuron (replacement) — `public/models/c-elegans-neuron.glb`

| Field | Value |
|---|---|
| Asset | AVA command interneuron, adult *C. elegans* nerve-ring EM reconstruction |
| Author | Witvliet, D., Mulcahy, B., Mitchell, J.K., et al. — Zhen Lab (Lunenfeld-Tanenbaum Research Institute, University of Toronto) |
| Source | Zenodo record 5637219 — https://zenodo.org/record/5637219 (`Adult_neuron_3d_models.zip`, `original/AVAR-SEM_adult.stl`) |
| License | **CC BY 4.0** (Zenodo metadata; dataset covers publication Witvliet et al., Nature 596, 257–261 (2021), https://doi.org/10.1038/s41586-021-03778-8) |
| Attribution | "Connectomes across development reveal principles of brain maturation" (Witvliet et al. 2021), Zhen Lab, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Why replacement | The original Sketchfab "Caenorhabditis elegans nervous system" model (Quanta Magazine) is **view-only** (`isDownloadable: false`) — see ASSET_DOWNLOADS.md. User approved this authentic stand-in. |
| Conversion | STL → GLB, centered, normalized to max extent 1.0; teal PBR material (restyle-able in R3F) |
| Optimization | gltfpack `-cc -mm` (no decimation — morphology detail kept); final **1.09 MB** |
| More cells | 214 cells available in the same Zenodo dataset (e.g., `RIMR-SEM_adult.stl`, `AVBR-SEM_adult.stl` kept in local source staging for a future multi-neuron visualization) |

---

## 7. MediaPipe face & iris landmarks — `public/models/mediapipe-face-iris.glb`

| Field | Value |
|---|---|
| Asset | Face mesh with iris (468-lm geometry) used by MediaPipe Face Mesh / Face Geometry |
| Author | Google MediaPipe team |
| Source | https://raw.githubusercontent.com/google-ai-edge/mediapipe/master/mediapipe/modules/face_geometry/data/face_model_with_iris.obj |
| License | **Apache-2.0** (verified LICENSE) |
| Attribution | Google — MediaPipe, Apache-2.0, https://github.com/google-ai-edge/mediapipe |
| Conversion | OBJ → GLB (normals computed); 478 verts / 906 tris; white PBR material, wireframe/points friendly |
| Optimization | gltfpack `-cc -mm` (no decimation); final **0.02 MB** |

---

## 8. ArecaSort reference imagery — `public/images/projects/arecasort/*.jpg`

| File | Author | License | Source |
|---|---|---|---|
| `arecanut-reference-01.jpg` | Jeevan Jose, Kerala, India (Jkadavoor) | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Areca_catechu_nuts_at_Kadavoor.jpg |
| `arecanut-reference-02.jpg` | Vinayaraj | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Areca_catechu_-_Areca_nut_at_Mayyil.jpg |
| `arecanut-reference-03.jpg` | Thamizhpparithi Maari | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:A_aesthetic_arecanut.JPG |

All licenses verified via the Wikimedia Commons API (`extmetadata.LicenseShortName`). Share-alike applies — keep attribution if reused.

**ArecaSort build-spec references (no download, for the machine 3D scene):**
- Modelling, Fabrication and Automation of Areca Nut Sorting Machine — http://article.sapub.org/10.5923.j.jmea.20170704.02.html
- Peeled and Raw Arecanut Segregation and Sorting using Machine Learning — https://ijirt.org/publishedpaper/IJIRT206792_PAPER.pdf
- Classification and Grading of Arecanuts using IoT and ML (KSCST) — https://www.kscst.org.in/spp/46_series/46s_spp/02_Exhibition_Projects/275_46S_BE_1180.pdf

---

## Format & loading notes (important for the build phase)

- All GLBs are **glTF 2.0 binary, Y-up**, written by three.js `GLTFExporter` and compressed with **gltfpack v1.2**.
- Compressed files use **KHR_meshopt_compression + KHR_mesh_quantization**. In three.js / R3F you MUST register the meshopt decoder:
  `useGLTF.preload(url, undefined, (loader) => loader.setMeshoptDecoder(MeshoptDecoder))` (MeshoptDecoder from `three/examples/jsm/libs/meshopt_decoder.module.js`).
- Materials are `MeshStandardMaterial`; per-part node names are preserved for animation (see each section above).
- Source files (DAE/STL/OBJ/URDF/SDF) staged under `C:\Users\soory\AppData\Local\Temp\opencode\asset_src` for regeneration; the web project ships only GLBs + images + SDF reference files.
