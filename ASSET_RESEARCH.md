# ASSET RESEARCH REPORT

**Project:** Premium portfolio website for **Dhanush Kannan** — Robotics & Automation Engineering student
**Date:** 2026-08-14
**Scope:** Visual assets for 7 portfolio sections (Hero, ArecaSort, LLM Robot Control, Quadruped, Quadrotor, C. elegans, Eye Gesture)
**Constraint:** Research only — nothing downloaded or added to the project yet.
**Note:** The project directory (`Default Project`) is currently empty — no existing project code, package.json, or framework config was found, so recommendations below target a **React Three Fiber (R3F) + Vite/Next** build.

---

## License key

| Tag | Meaning |
|-----|---------|
| ✅ Free / open | No cost, redistribution permitted with attribution |
| ⚠️ Verify | Appears free but license must be confirmed on the source page before use |
| ❌ Paid / restricted | Requires payment or has restrictive terms |
| 🔧 Convert | Asset is DAE/STL/OBJ/URDF — needs conversion to `.glb` (Blender / `gltf-transform`) for R3F |

---

## 1. Hero — Realistic 6-axis industrial robotic arm (GLB/GLTF, dark/futuristic)

### Candidates

**A. "6 Axis Industrial Robot Arm" — Jayson Stauffer (Sketchfab)**
- URL: https://sketchfab.com/3d-models/6-axis-industrial-robot-arm-3ecc74c22c584b2b8295f17dedcdb89f
- What it is: Free 6-axis industrial robot arm modelled after the HansRobot; clean studio-shaded model ideal for dark scenes. ~8.2k triangles / 4.4k vertices (game-ready).
- Type: **GLB/GLTF** (native Sketchfab download), also OBJ/FBX/Blend.
- License: **✅ CC Attribution** — free for commercial use with credit.
- Notes: Best free-to-use, real-time-ready 6-axis arm found. Recolourable with standard PBR materials for a dark/futuristic look.

**B. "Robot Arm" — Yali Izzo (Poly Pizza)**
- URL: https://poly.pizza/m/1JbGi41I1l1
- What it is: Low-poly articulated robot arm; part of the old Google Poly library mirrored on Poly Pizza.
- Type: **GLB/GLTF** (Poly Pizza serves GLB downloads).
- License: **✅ CC Attribution 3.0**.
- Notes: Stylised/low-poly — good fallback if you want a clean, abstract look, but less "industrial realistic" than A.

**C. "Robot Arm" — m m (Poly Pizza)**
- URL: https://poly.pizza/m/aL6uHwsMCVF
- What it is: Low-poly robot arm, also Google Poly-sourced.
- Type: **GLB/GLTF**.
- License: **✅ CC Attribution 3.0**.
- Notes: Lower fidelity than A; backup option.

**D. "Industrial Robot Arm 01 (Clean/Dirty)" — Fabio Orsi (Sketchfab)**
- URL: https://sketchfab.com/fabioorsi
- What it is: Realistic, heavily-detailed PBR industrial robot arm (clean + dirty material variants).
- Type: GLB/GLTF (Sketchfab).
- License: **⚠️ Verify** — free model, confirm CC license + attribution on the model page.
- Notes: Highest visual quality of the Sketchfab options; heavier polygon count.

**E. ABB / KUKA / Kawasaki / Fanuc / Yaskawa URDF+mesh packs — work-r-labs/robots (GitHub)**
- URL: https://github.com/work-r-labs/robots
- What it is: 62 plug-and-play robot assets (44 ABB, 16 Kawasaki, 2 Fanuc, 2 Yaskawa) with **URDF + USD** — e.g. ABB IRB 1100/1200, KR-series-style industrial arms.
- Type: URDF / USD. **🔧 Convert** to GLB (import USD into Blender 3.6+/4.x → export GLB).
- License: **✅ Open source** (MIT) — verify LICENSE file in repo.
- Notes: Most *authentic* industrial geometry (real CAD-derived); conversion step required.

**F. Universal Robots ROS2 description — UniversalRobots/Universal_Robots_ROS2_Description (GitHub)**
- URL: https://github.com/UniversalRobots/Universal_Robots_ROS2_Description
- What it is: Official UR3e/UR5e/UR10e/UR20/UR30 URDF + STL/DAE meshes.
- Type: URDF/STL. **🔧 Convert**.
- License: **✅ BSD-3** for code; UR mesh files governed by UR "Terms and Conditions for use of Graphical Documentation" (free but non-OSI terms).
- Notes: Cobot aesthetic (white rounded arm) — could work as a modern hero robot.

**G. ABB IRB 1600ID — 3D CAD Browser**
- URL: https://www.3dcadbrowser.com/3d-model/abb-irb-1600id-6-axis-robot
- What it is: CAD-accurate ABB 6-axis arm.
- Type: STEP/IGES + converted GLB/GLTF, USD, FBX, OBJ, etc.
- License: **❌ Restricted** — download requires "Free with uploads" or paid account.
- Notes: Skip unless you're willing to trade uploads/accounts.

### Hero — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | 6 Axis Industrial Robot Arm (Jayson Stauffer) | Sketchfab | GLB/GLTF | CC-BY | Free, real-time-ready, 6-axis, fits dark scenes |
| 2 | Industrial Robot Arm 01 (Fabio Orsi) | Sketchfab | GLB/GLTF | CC-BY (verify) | Highest visual fidelity |
| 3 | ABB IRB 1100/1200 (work-r-labs) | GitHub | USD→GLB | MIT (verify) | Most authentic industrial geometry, needs conversion |

**Fallback:** Yali Izzo Robot Arm (Poly Pizza, CC-BY) if a stylised hero is preferred.
**Recommendation:** Use **A** as the default GLB hero asset; if you want jaw-dropping fidelity, evaluate **D**; if you want a CAD-true ABB robot that matches an "automation engineer" story, convert **E**.

---

## 2. ArecaSort — Arecanut sorting machine (machine-vision agricultural sorting)

**Reality check:** No downloadable GLB/GLTF of an arecanut sorting machine exists on Sketchfab/Poly Pizza/CGTrader/GitHub. This section is best served by a **hand-built procedural R3F scene** (conveyor + hopper + camera rig + servo flap + arecanut instances) using free arecanut imagery as texture reference, OR by embedding free machine video/photo material. Candidate assets below are ranked accordingly.

### Candidates

**A. Procedural R3F conveyor + vision-sorting rig (build in-house)**
- URL: n/a (engineered in React Three Fiber)
- What it is: Custom 3D scene: inclined hopper → vibrating feeder → belt conveyor → overhead industrial camera → microcontroller + servo diverter flap → grade bins. All primitive geometry + free arecanut textures.
- Type: **GLB (exported at build time)** / procedural geometry.
- License: **✅ No licensing risk** — fully original.
- Notes: **Recommended.** Matches the ArecaSort project exactly (camera + servo + conveyor + ML grading), looks premium, and avoids generic stock imagery. Model the machine per the papers in C/D.

**B. GELGOOG "Optical Sorting Machine / Intelligent Fruit Grading System" (YouTube)**
- URL: https://www.youtube.com/watch?v=pR2DsjMD-Ao
- What it is: Professional footage of an industrial vision sorting line (ultra-HD industrial cameras, LED lighting, multi-grade discharge/diverters) — the exact same sensing/sorting architecture as ArecaSort.
- Type: **Video** (YouTube embed).
- License: **⚠️ Verify** — standard YouTube license permits embedding; contact channel for redistribution rights. Not arecanut-specific.
- Notes: Strong atmospheric/b-roll option inside a video modal or as a project gallery clip.

**C. "Modelling, Fabrication and Automation of Areca Nut Sorting Machine" (sapub.org)**
- URL: http://article.sapub.org/10.5923.j.jmea.20170704.02.html
- What it is: Peer-reviewed paper with **engineering figures** of a two-phase arecanut sorter (tapered pipe size separation + camera/colour servo separation), including hopper angles and pipe-assembly layout drawings.
- Type: **Image** (paper figures, PNG/JPG).
- License: **⚠️ Verify** — publisher's open-access terms; cite/credit. Figures are schematic, not glossy.
- Notes: Best *accurate* reference for rebuilding the machine in 3D (used as build spec for candidate A).

**D. "Peeled and Raw Arecanut Segregation and Sorting using Machine Learning" (IJIRT PDF)**
- URL: https://ijirt.org/publishedpaper/IJIRT206792_PAPER.pdf
- What it is: Project paper describing the exact ArecaSort-style pipeline — USB camera → OpenCV preprocessing → Random Forest/SVM → Arduino + servo sorting. Contains Fig.1 system block/hardware imagery.
- Type: **Image/PDF**.
- License: **⚠️ Verify** — academic PDF; cite. Schematic quality.
- Notes: Excellent technical spec; same caveats as C.

**E. KSCST student-project report — "Classification and Grading of Arecanuts using IoT and ML" (PDF)**
- URL: https://www.kscst.org.in/spp/46_series/46s_spp/02_Exhibition_Projects/275_46S_BE_1180.pdf
- What it is: Conveyor-belt + IR sensor + camera + servo arecanut grader hardware documentation with photos.
- Type: **Image/PDF**.
- License: **⚠️ Verify** — institutional report; cite. Photo quality is amateur.
- Notes: Useful photographic reference of a real small-scale build.

**F. Arecanut imagery — Wikimedia Commons (Category:Areca nut)**
- URL: https://commons.wikimedia.org/wiki/Category:Areca_nut
  - e.g. "Areca catechu nuts at Kadavoor.jpg": https://commons.wikimedia.org/wiki/File:Areca_catechu_nuts_at_Kadavoor.jpg
- What it is: 100+ free arecanut/betel-nut photographs (raw nuts, processed grades, palms, markets).
- Type: **Image** (JPG).
- License: **✅ CC BY-SA 4.0** (individual files vary; check each file page).
- Notes: Perfect as **texture references** for the 3D arecanut meshes and/or colour swatches for the grades.

### ArecaSort — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | Procedural R3F sorting rig (hoppers→conveyor→camera→servo→bins) | Built in-house | GLB/procedural | ✅ Original | Exactly matches the project; zero risk; premium look |
| 2 | Arecanut photos (Wikimedia Commons) | commons.wikimedia.org | Image | CC BY-SA (per file) | Free nut textures + grade swatches |
| 3 | Areca nut sorter paper figures (sapub.org) | article.sapub.org | Image/PDF | Cite (verify) | Build-spec reference for the 3D machine |

**Alternative:** GELGOOG optical-sorting video (YouTube embed) for a project-gallery clip.

---

## 3. LLM Robot Control — ROS2 mobile robot / Gazebo simulation

### Candidates

**A. TurtleBot3 Burger & Waffle meshes — ROBOTIS-GIT/turtlebot3 (GitHub)**
- URL: https://github.com/ROBOTIS-GIT/turtlebot3
- What it is: The **canonical ROS2/Gazebo education robot**. `turtlebot3_description/meshes/` contains `burger_base.stl`, `waffle_base.stl`, wheels, LDS-01 lidar, OpenMANIPULATOR-X arm — everything needed to render a burger or waffle with LiDAR scanning pattern.
- Type: **STL/DAE** (via URDF). **🔧 Convert** to GLB for R3F.
- License: **✅ Apache-2.0**.
- Notes: Most recognisable "ROS2 Gazebo" robot; perfect for the LLM Robot Control project card. Add a 2D scan ring / rviz-style point cloud in the scene for the sim feel.

**B. TurtleBot3 Gazebo models — ROBOTIS-GIT/turtlebot3_simulations**
- URL: https://github.com/ROBOTIS-GIT/turtlebot3_simulations/tree/ros2-devel/turtlebot3_gazebo/models
- What it is: Ready-made SDF Gazebo models (burger, waffle, waffle_pi) + worlds (house, maze, DQN world).
- Type: SDF (references the STL meshes from A). **🔧 Convert** meshes only.
- License: **✅ Apache-2.0**.
- Notes: Same robot; use if you want the exact Gazebo world aesthetics (turtlebot3_house) as a scene backdrop.

**C. TurtleBot3 Burger URDF (mirror datasets / docs)**
- URL: https://docs.ros.org/en/jazzy/p/turtlebot3_description/ (ROS index mirror) · URDF sample: https://github.com/Daniella1/urdf_files_dataset/.../turtlebot3_burger.urdf
- What it is: Independent copies of the URDF + mesh references; convenient for a quick single-file fetch.
- Type: URDF/STL. **🔧 Convert**.
- License: **✅ Apache-2.0** (upstream).
- Notes: Convenience mirror only; prefer upstream repo A.

**D. TurtleBot4 (alternate) — Clearpath Robotics / turtlebot4 GitHub**
- URL: https://github.com/turtlebot/turtlebot4
- What it is: Newer RTK-capable TurtleBot; URDF + meshes.
- Type: URDF/STL. **🔧 Convert**.
- License: **✅ Open source** (BSD-3) — verify LICENSE.
- Notes: More "premium/hardware-heavy" look than TurtleBot3; heavier geometry.

**E. Husky / Jackal (alternate) — Clearpath ROS packages**
- URL: ROS docs / GitHub `clearpathrobotics/husky` (https://github.com/husky/husky)
- What it is: Outdoor research UGVs popular in university labs; URDF + meshes.
- Type: URDF/STL. **🔧 Convert**.
- License: **✅ BSD-3** (verify).
- Notes: Only if the project actually used Husky-class hardware; TurtleBot3 is more likely to match.

### LLM Robot Control — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | TurtleBot3 Burger meshes | ROBOTIS-GIT/turtlebot3 | STL→GLB | Apache-2.0 | Canonical ROS2 robot; matches Gazebo story |
| 2 | TurtleBot3 Gazebo models/worlds | ROBOTIS-GIT/turtlebot3_simulations | SDF/STL | Apache-2.0 | Authentic sim backdrops |
| 3 | TurtleBot4 meshes | github.com/turtlebot/turtlebot4 | STL→GLB | BSD-3 (verify) | Premium upgrade if hardware matches |

**Recommendation:** Render **TurtleBot3 Burger** (or Waffle) converted to GLB, with a rotating 2D LiDAR scan ring and RViz-style grid to sell the "LLM → ROS2 → Gazebo" narrative.

---

## 4. Quadruped — Unitree Go2

### Candidates

**A. Unitree Go2 URDF + meshes — unitreerobotics/unitree_ros (official GitHub)**
- URL: https://github.com/unitreerobotics/unitree_ros (`robots/go2_description`)
- What it is: Official ROS package with `go2_description.urdf` and per-part meshes (`hip.dae`, `thigh.dae`, `calf.dae`, `foot.dae`, base) with accurate mass/inertia — the **real Go2 geometry**.
- Type: **DAE meshes** via URDF. **🔧 Convert** (DAE → GLB in Blender) or load DAE directly via three.js `ColladaLoader`.
- License: **✅ MIT** (verify repo LICENSE; unitree_ros is MIT per its LICENSE file).
- Notes: Most authentic; the black/aluminium Go2 look is already "futuristic". Joints are defined so you can drive a trot gait in R3F.

**B. Unitree model pack — unitreerobotics/unitree_model (GitHub → Hugging Face)**
- URL: https://github.com/unitreerobotics/unitree_model · HF dataset: https://huggingface.co/datasets/unitreerobotics/unitree_model
- What it is: Official multi-format robot models (URDF, USD; Go2, B2, H1, G1, A1, Aliengo). Deprecated on GitHub — updates on Hugging Face.
- Type: URDF/USD. **🔧 Convert**.
- License: **✅ Open source** (verify LICENSE in repo/dataset).
- Notes: One-stop shop if you also want G1/B2 humanoid/quadruped variants for other projects.

**C. ManiSkill-UnitreeGo2 URDF — haosulab/ManiSkill-UnitreeGo2 (GitHub)**
- URL: https://github.com/haosulab/ManiSkill-UnitreeGo2
- What it is: Clean Go2 URDF (adapted from unitree_ros) used for RL benchmarks; self-contained.
- Type: URDF/STL. **🔧 Convert**.
- License: **⚠️ Verify** — "adapted from unitree_ros"; likely MIT (upstream) — confirm.
- Notes: Convenient single-repo fetch; same geometry as A.

**D. INRIA Go2 description — inria-paris-robotics-lab/go2_description (GitHub)**
- URL: https://github.com/inria-paris-robotics-lab/go2_description
- What it is: Calibrated Go2/G1 URDF/SRDF tuned to physical robots; includes pinocchio loaders.
- Type: URDF/STL. **🔧 Convert**.
- License: **✅ Open source** (verify).
- Notes: Academic fork of A; useful only if you need calibrated inertias — prefer A for visuals.

### Quadruped — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | Go2 meshes + URDF | unitreerobotics/unitree_ros | DAE→GLB | MIT (verify) | Official geometry, real joints for gait animation |
| 2 | Unitree model pack | HF datasets/unitreerobotics/unitree_model | URDF/USD | Open (verify) | Multi-format official pack |
| 3 | ManiSkill-UnitreeGo2 URDF | haosulab/ManiSkill-UnitreeGo2 | STL→GLB | MIT (verify) | Self-contained clone |

**Recommendation:** Convert `go2_description` DAE meshes to GLB; drive hip/thigh/calf joints with a sine-wave gait in R3F. Add a Unitree-style black/red HUD ring for the futuristic vibe.

---

## 5. Quadrotor — PX4 drone simulation

### Candidates

**A. PX4 X500 Gazebo model — PX4/PX4-gazebo-models (official GitHub)**
- URL: https://github.com/PX4/PX4-gazebo-models (`models/x500_base/`)
- What it is: The **default PX4 SITL quadrotor** (Holybro X500) — `HGD-CF.dae` + `5010Base.dae` + `5010Bell.dae` + `1345_prop_ccw/cw.stl` prop meshes, motors, Pixhawk, GPS. Also `x500_lidar`/`x500_lidar_2d` variants.
- Type: **DAE/STL** (SDF model). **🔧 Convert** to GLB.
- License: **✅ BSD-3-Clause**.
- Notes: Most authentic "PX4 Gazebo" look; animate rotor spin around z-axis. Matches any SITL/offboard-control project.

**B. "Quadcopter DJI Mini Drone" — Hexa (Sketchfab)**
- URL: https://sketchfab.com/3d-models/quadcopter-dji-mini-drone-f8095ba016e94c88ab87af5d6dacdfd9
- What it is: Mid/high-poly game-ready drone (DJI Mavic Mini style), 57k verts / 98k tris, 1K PBR textures, separate FBX, **GLTF, GLB**, OBJ.
- Type: **GLB/GLTF** (native).
- License: **⚠️ Verify** — free download; confirm CC license/attribution on page.
- Notes: Best *instant-use* high-quality GLB (no conversion). Consumer-drone aesthetic (vs. industrial X500).

**C. "Quad-copter drone" — tamescrawl2 (Sketchfab)**
- URL: https://sketchfab.com/3d-models/quad-copter-drone-4682a9d8cc5c4e6a882c1b7cefb3f14d
- What it is: Sleek modern quad-copter; free download; asks for "tamescrawl2" credit in descriptions/credits.
- Type: GLB/GLTF (Sketchfab download).
- License: **✅ CC-BY-like** (credit requested).
- Notes: Clean, modern, low-hassle.

**D. "quadcopter" (high-end) — Lynx67 (Sketchfab)**
- URL: https://sketchfab.com/3d-models/quadcopter-430a6f2a9b634cc88649226eecad1599
- What it is: High-end detailed quadcopter: carbon-fibre frame, foldable arms, brushless motors, 3-axis gimbal camera, GPS — separated, named meshes, realistic PBR.
- Type: GLB/GLTF (Sketchfab download).
- License: **⚠️ Verify** (free or paid store — check page).
- Notes: 322k triangles — heavy; use only if you need photorealism and can decimate.

**E. "Animated Drone" — hartwelkisaka (Sketchfab)**
- URL: https://sketchfab.com/3d-models/animated-drone-d47d61f8a78d4cce9f985ad7ade3e403
- What it is: Free drone with **pre-baked propeller animations**.
- Type: **GLB/GLTF (animated)**.
- License: **⚠️ Verify** ("Free for whatever purpose" stated; confirm formal license).
- Notes: Instant spinning-prop animation for zero-effort motion.

**F. Low-poly drones — Poly Pizza**
- URL: https://poly.pizza/search/Drone
- What it is: Google-Poly-derived low-poly drones ("Drone", "Drone core").
- Type: GLB.
- License: **✅ CC-BY 3.0**.
- Notes: Stylised fallback.

### Quadrotor — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | PX4 X500 model (x500_base) | PX4/PX4-gazebo-models | DAE→GLB | BSD-3 | Authentic PX4 SITL look; animate rotors |
| 2 | Quadcopter DJI Mini Drone (Hexa) | Sketchfab | GLB/GLTF | Verify | Best instant-use high-fidelity GLB |
| 3 | Quad-copter drone (tamescrawl2) | Sketchfab | GLB/GLTF | CC-BY | Free, sleek, credit only |

**Recommendation:** Default to the **PX4 X500** (fits "PX4/Gazebo" narrative); use **Hexa's DJI Mini** GLB when you want a glossy, camera-drone aesthetic without any conversion work.

---

## 6. C. elegans — Neural connectome visualization

### Candidates

**A. "Caenorhabditis elegans nervous system" — Quanta Magazine (Sketchfab)**
- URL: https://sketchfab.com/3d-models/caenorhabditis-elegans-nervous-system-77d6ae5e7c95415d9d61d13352f65193
- What it is: **3D model of the complete C. elegans nervous system** (302 neurons) — literally the connectome in 3D, published by Quanta Magazine (journalism outlet, science-accurate).
- Type: **GLB/GLTF** (Sketchfab download).
- License: **⚠️ Verify** — likely CC-BY; confirm on model page.
- Notes: The single most on-brand asset for a connectome project card. High triangle count (millions) — may need decimation via `gltf-transform` / Meshopt for web.

**B. Virtual Worm — Caltech / WormBase (full anatomy)**
- URL: http://caltech.wormbase.org/virtualworm/
- What it is: Cell-by-cell 3D reconstruction of the adult hermaphrodite (hypodermis, nervous system, alimentary, muscles, reproductive system) built in Blender. Includes nervous-system fly-over animations.
- Type: **Blender `.blend`** (downloadable) **🔧 Convert** → GLB.
- License: **✅ MIT** (stated on site).
- Notes: Full-worm visual (semi-transparent body + glowing neurons) is stunning for a hero-like project background.

**C. OpenWorm Browser — openworm/wormbrowser (GitHub)**
- URL: https://github.com/openworm/wormbrowser · live: https://experiments.withgoogle.com/openworm-browser
- What it is: WebGL body-browser using VirtualWorm neurons (302 neurons, open-3d-viewer engine).
- Type: Code + GLB/mesh data (browser consumes 3D models).
- License: **✅ MIT / open source** (verify).
- Notes: Reference implementation for embedding a worm-browser widget directly into the portfolio — very premium, interactive, fully attributed to VirtualWorm/OpenWorm.

**D. Connectome datasets → custom R3F force-directed graph (build in-house)**
- Sources: **NemaNode** (https://nemanode.org/) · **WormWideWeb Connectome** (https://wormwideweb.org/connectome/) · **OpenWorm Connectome Toolbox** (https://openworm.org/ConnectomeToolbox/) · `buhrmann/elegans` JSON dataset (https://github.com/buhrmann/elegans)
- What it is: Clean, downloadable node/edge connectome data (302 neurons, ~7k connections; Varshney 2011 / Witvliet 2021 / Cook 2019). Build a 3D graph in R3F (points + curves, custom shaders, camera fly-around) — fully original, no asset licensing.
- Type: **Data (CSV/JSON)** → rendered as WebGL graph.
- License: **✅ Public / open datasets** (cite original papers: White 1986, Varshney 2011, Witvliet 2021).
- Notes: **Recommended for the "wow" factor** — an interactive, animatable connectome is more impressive than a static GLB and perfectly matches "C. elegans neural connectome visualization".

**E. Neuron/network GLB models — community & NIH**
- URL: Sketchfab "Neuron Cell Structure" by Nima (paid store): https://sketchfab.com/3d-models/neuron-cell-structure-f33ea01f8e674578b55ac51d110b1721 (GLB, ❌ paid) · BlenderNEURON gallery (https://blenderneuron.org/) hosts JustasB's hippocampal CA1 pyramidal cell / neocortical column / olfactory bulb models on Sketchfab (⚠️ verify).
- What it is: Single-neuron morphologies (soma/dendrite/axon) and small networks.
- Type: GLB.
- License: Mixed (paid / CC — verify each).
- Notes: Good if you want a *cell*, but the connectome (A/D) is more on-message for this project.

### C. elegans — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | Connectome datasets → custom 3D graph | NemaNode / WormWideWeb / OpenWorm | Data→WebGL | Public (cite) | Interactive, original, premium |
| 2 | C. elegans nervous system 3D model | Quanta Magazine (Sketchfab) | GLB/GLTF | CC-BY (verify) | Ready-made complete connectome model |
| 3 | Virtual Worm full anatomy | caltech.wormbase.org | .blend→GLB | MIT | Full worm body + glowing neurons |

**Recommendation:** Build the **interactive connectome graph** (candidate D) as the primary visual — it's the most distinctive, fully original asset of the whole portfolio. Keep Quanta's 3D model (A) as a static fallback or thumbnail.

---

## 7. Eye Gesture — MediaPipe iris tracking / face mesh

### Candidates

**A. MediaPipe Canonical Face Model with Iris — google-ai-edge/mediapipe (official GitHub)**
- URL: https://github.com/google-ai-edge/mediapipe/blob/master/mediapipe/modules/face_geometry/data/face_model_with_iris.obj
- What it is: The **exact official canonical 3D face mesh** (468 face landmarks + 10 iris landmarks, 478 total) used to map MediaPipe runtime landmarks to 3D space. Served with the `face_geometry` module.
- Type: **OBJ** **🔧 Convert** to GLB (or load with three.js `OBJLoader`).
- License: **✅ Apache-2.0**.
- Notes: The definitive asset — renders as a wireframe/surface mesh you can overlay with the actual 478 tracked points in R3F. On-message, authentic, zero cost.

**B. MediaPipe Landmark Viewer — cornpip/mediapipe_landmark_viewer (GitHub)**
- URL: https://github.com/cornpip/mediapipe_landmark_viewer · live: https://cornpip.github.io/mediapipe_landmark_viewer/
- What it is: Interactive 3D viewer rendering all 478 Face Mesh landmarks with indices; iris points (468–477) toggleable in cyan; dark/light themes. Built from the official OBJ + landmark JSON.
- Type: **Code (Three.js)** + OBJ/JSON assets.
- License: **✅ Open source** (verify repo LICENSE).
- Notes: Best reference for *how* to draw the mesh + iris overlay; reuse the technique in R3F (usePoints/useLine on landmarks).

**C. MediaPipe Face Landmarker docs & model assets — Google AI Edge**
- URL: https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker · model: `https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task`
- What it is: Official docs, sample images, and downloadable `.task` model bundle (FaceMesh-V2, 478 landmarks + 52 blendshapes + transformation matrix).
- Type: **Image** (docs screenshots) + model file (.task).
- License: **✅ Apache-2.0** (MediaPipe).
- Notes: Source of the demo imagery / result visualizations used across the web; good for a static card image if you don't want to build the 3D viewer.

**D. MediaPipe Iris research post — Google Research Blog**
- URL: https://research.google/blog/mediapipe-iris-real-time-iris-tracking-depth-estimation/
- What it is: Announcement with demo visuals of iris tracking and **depth-from-iris estimation** (<10% error).
- Type: **Image/Video** (blog embeds + live demos).
- License: **⚠️ Verify** — blog imagery for reference; Google terms apply.
- Notes: Useful copy reference ("iris diameter ~11.7mm → metric depth") to describe the project; not a licensed asset for the page itself.

**E. Gaze-tracking demo repos — Real-J/Gaze-Tracking (GitHub)**
- URL: https://github.com/Real-J/Gaze-Tracking
- What it is: OpenCV + MediaPipe Face Mesh iris/gaze tracker with overlay visuals (green eye landmarks, red iris, yellow combined centre).
- Type: Code + captured demo **Image/Video**.
- License: **✅ Open source** (verify).
- Notes: Screenshots could illustrate results; better to build the live demo with R3F.

### Eye Gesture — Best 3 (ranked)

| # | Asset | Source | Type | License | Verdict |
|---|-------|--------|------|---------|---------|
| 1 | Canonical face model with iris (OBJ) | google-ai-edge/mediapipe | OBJ→GLB | Apache-2.0 | Official mesh; build wireframe + live 478-pt overlay |
| 2 | MediaPipe Landmark Viewer (code pattern) | cornpip/mediapipe_landmark_viewer | Code/OBJ | Open (verify) | Proven technique for iris-point rendering |
| 3 | Face Landmarker model + docs visuals | Google AI Edge | Image/.task | Apache-2.0 | Official demo imagery for static cards |

**Recommendation:** Convert the **official canonical face mesh** to GLB; in R3F render the mesh as a semi-transparent wireframe and overlay the 478 tracked points (iris in cyan), optionally wire up a webcam via `@mediapipe/tasks-vision` for a live mirror effect — a genuinely premium, on-theme interactive.

---

## Cross-cutting notes

1. **Conversion pipeline (DAE/STL/OBJ/URDF → GLB):** Blender 4.x (import → export glTF/GLB, ensure "Y-UP / -Z forward") or `gltf-transform` CLI (batched, meshopt compression). Compress heavy models with **KHR_mesh_quantization / Draco** for web performance.
2. **Attribution:** Every CC-BY asset requires a credit line — put a small `attributions` section in the site footer (and keep `docs/ASSETS.md` with source URLs + licenses).
3. **Hosting:** Bundle GLBs under `/public/models/` in Vite/Next; lazy-load per section (`<Suspense>` + `useGLTF` + `useProgress`).
4. **Dark/futuristic styling:** Prefer models with clean PBR (metalness/roughness) so scene lighting + emissive accents (cyan/orange) sell the sci-fi look — applies to hero, quadrotor, quadruped, and connectome.
5. **Unverified items:** Anything tagged "⚠️ Verify" must be confirmed on the source page before shipping. Prices and download options on Sketchfab/Fab change over time.

## Highest-confidence shortlist (no-conversion, free, immediate use)

| Section | Asset | Format | License |
|---------|-------|--------|---------|
| Hero | 6 Axis Industrial Robot Arm (Jayson Stauffer, Sketchfab) | GLB | CC-BY |
| Quadrotor | Quadcopter DJI Mini Drone (Hexa, Sketchfab) | GLB | Verify |
| Quadrotor | Quad-copter drone (tamescrawl2, Sketchfab) | GLB | CC-BY |
| C. elegans | C. elegans nervous system (Quanta Magazine, Sketchfab) | GLB | Verify |
| Eye Gesture | MediaPipe face_model_with_iris | OBJ→GLB | Apache-2.0 |

**Conversion required, free, high-quality:**

| Section | Asset | Source | License |
|---------|-------|--------|---------|
| Hero | ABB IRB 1100/1200 | work-r-labs/robots (GitHub) | MIT |
| LLM Robot Control | TurtleBot3 Burger/Waffle | ROBOTIS-GIT/turtlebot3 | Apache-2.0 |
| Quadruped | Unitree Go2 (go2_description) | unitreerobotics/unitree_ros | MIT |
| Quadrotor | PX4 X500 (x500_base) | PX4/PX4-gazebo-models | BSD-3 |
| C. elegans | Virtual Worm | caltech.wormbase.org | MIT |
