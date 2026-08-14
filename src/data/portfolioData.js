export const profileData = {
  name: "Dhanush Kannan S",
  title: "Robotics & Automation Engineer",
  degree: "B.E. in Robotics and Automation Engineering",
  institution: "Sahyadri College of Engineering and Management, Mangaluru",
  expectedGraduation: "May 2027",
  location: "Mysuru / Mangaluru, Karnataka, India",
  email: "dhanushkannans67@gmail.com",
  linkedin: "https://linkedin.com/in/dhanushkannans",
  github: "https://github.com/DHANUSHKANNANS",
  cvPath: "/dhanush_details/DHANUSH_CV.pdf",
  imagePath: "/dhanush_details/dhanush_image.jpeg",
  bio: "Results-driven Robotics & Automation Engineering undergraduate specializing in embedded systems, autonomous robot design, and AI-driven control. Proven track record building production-oriented robotics systems end-to-end—from mechanical design and firmware to ML pipelines—backed by industrial collaboration and ₹7 lakh in startup funding. Author on five submitted research papers spanning quadruped robotics, UAV stability, and assistive human-robot interaction.",
  
  highlights: [
    { label: "Startup Grant", value: "₹7.0 Lakh", detail: "GENESIS EIR Funding" },
    { label: "Industry Partner", value: "AIRAT Systems", detail: "LLP Collaboration" },
    { label: "Intellectual Property", value: "1 Patent", detail: "Form 2 Specification" },
    { label: "Research", value: "5 Papers", detail: "Submitted / Presented" },
  ]
};

export const projectsData = [
  {
    id: "arecasort",
    num: "01",
    title: "ArecaSort: Intelligent Arecanut Sorting System",
    category: "ML / Computer Vision / Mechanical Design",
    domain: "Agricultural Automation & Edge AI",
    status: "Ongoing Industrial Project",
    tech: ["ML", "Computer Vision", "SolidWorks", "Form 2 Patent", "Edge AI"],
    shortDesc: "Automated arecanut visual grading system with a novel helical disc singulation mechanism, backed by ₹7 Lakh GENESIS EIR startup funding and AIRAT Systems LLP collaboration.",
    problem: "Traditional manual arecanut grading is labor-intensive, subjective, and slow. Automated sorting requires high-speed singulation of irregular organic nuts coupled with instant multi-class visual quality estimation.",
    approach: "Developing a custom mechanical singulation feeder using helical disc geometry, paired with an industrial camera rig running a custom-trained, self-collected image dataset for real-time edge classification.",
    patentTitle: "ML-based arecanut visual grading system with helical disc singulation mechanism",
    patentStatus: "Form 2 Complete Specification drafted, part of ArecaSort project",
    funding: "Secured ₹7 Lakh in startup funding through GENESIS - Entrepreneur-in-Residence (EIR) and industrial collaboration with AIRAT Systems LLP.",
    images: [
      "/images/projects/arecasort/arecanut-reference-01.jpg",
      "/images/projects/arecasort/arecanut-reference-02.jpg",
      "/images/projects/arecasort/arecanut-reference-03.jpg"
    ],
    model: null,
    github: null
  },
  {
    id: "llm-robot-control",
    num: "02",
    title: "LLM Robot Control",
    category: "ROS 2 / AI / Robotics Simulation",
    domain: "Natural Language Autonomy",
    status: "GitHub 2026",
    tech: ["ROS 2 (Jazzy)", "Gazebo", "Docker", "Groq API", "ROSA Framework", "Qwen LLM"],
    shortDesc: "Natural-language robot control interface translating plain-English commands into ROS 2 navigation, velocity control, SLAM exploration, and map management via NASA JPL ROSA framework.",
    problem: "Complex ROS 2 interfaces require specialized robotics knowledge. Connecting natural language LLM reasoning directly to ROS 2 topic/action servers safely requires robust agentic routing and tool execution.",
    approach: "Built a fully Dockerized pipeline using the NASA JPL ROSA agent framework. Re-engineered paid LLM dependencies to run completely free via Groq API (Qwen model) and resolved complex action routing and token limit edge cases.",
    model: "/models/turtlebot3-burger.glb",
    modelInfo: "Canonical TurtleBot3 Burger model with multi-part hierarchy (base, spinning wheels, rotating LDS LiDAR tower).",
    github: "https://github.com/DHANUSHKANNANS/llm-robot-control"
  },
  {
    id: "c-elegans-sim",
    num: "03",
    title: "C. elegans Connectome Neural Simulation",
    category: "Bio-Inspired Robotics / ROS 2",
    domain: "Neural Circuit Dynamics",
    status: "GitHub 2026",
    tech: ["ROS 2", "RViz2", "Python", "Bio-Modeling"],
    shortDesc: "ROS 2 package modeling neuron-level signal propagation and visualizing network activity in real time within RViz2 for the C. elegans neural connectome.",
    problem: "Bridging biological neural circuit dynamics with modular robotics control middleware requires simulating cell-to-cell signal transmission in real time.",
    approach: "Structured a reusable ROS 2 node architecture that models connectome synaptic weights and soma activation states, publishing real-time telemetry markers visualized natively in RViz2.",
    model: "/models/c-elegans-neuron.glb",
    modelInfo: "Visualization asset derived from Zenodo EM reconstruction (AVA command interneuron, Witvliet et al. 2021).",
    github: "https://github.com/DHANUSHKANNANS/celegans_neural_sim"
  },
  {
    id: "quadruped-health",
    num: "04",
    title: "Actuator-Health-Aware Quadruped Project",
    category: "Legged Robotics / Control Research",
    domain: "Fault-Tolerant Autonomy",
    status: "GitHub 2026",
    tech: ["ROS 2", "CHAMP Controller", "Gazebo", "Unitree Go2"],
    shortDesc: "Proactive gait redistribution controller for quadruped robots that dynamically shifts footstep loading away from degraded actuators to extend mission lifespan.",
    problem: "Actuator overheating or mechanical degradation during extended legged robot deployments leads to catastrophic leg failure if gait parameters remain unadjusted.",
    approach: "Designed an health-aware footstep load redistribution optimization layer integrated with the CHAMP quadruped controller and validated on Unitree Go2 in Gazebo physics simulation.",
    researchPaper: "1st Author on conference paper submission (Paper ID 565)",
    model: "/models/unitree-go2.glb",
    modelInfo: "Full multi-joint Unitree Go2 quadruped assembly with FL/FR/RL/RR leg kinematics.",
    github: "https://github.com/DHANUSHKANNANS/Actuator-Health-Aware-Footstep-Load-Redistribution"
  },
  {
    id: "quadrotor-stability",
    num: "05",
    title: "Quadrotor Stability Under Rotor Thrust Degradation",
    category: "UAV Research / Flight Dynamics",
    domain: "Aerial Robotics SITL",
    status: "GitHub 2026",
    tech: ["PX4 SITL", "Gazebo", "MAVSDK-Python", "PX4 Autopilot"],
    shortDesc: "Empirical study evaluating quadrotor attitude and altitude stability under progressive single-rotor thrust loss using PX4 SITL and MAVSDK.",
    problem: "Single-rotor degradation in multirotors causes severe yaw coupling and altitude drop, requiring quantitative trajectory characterization under partial motor failure.",
    approach: "Executed systematic empirical flight test scenarios in Gazebo SITL using MAVSDK-Python scripts to inject progressive rotor loss profiles and log high-frequency telemetry for failure mode analysis.",
    researchPaper: "Co-Author on conference paper submission (Paper ID 655)",
    model: "/models/px4-x500.glb",
    modelInfo: "Holybro X500 quadrotor frame with four independently rotatable rotor assemblies.",
    github: "https://github.com/DHANUSHKANNANS/Quadrotor-Stability-Under-Rotor-Thrust-Degradation"
  },
  {
    id: "eye-gesture-controller",
    num: "06",
    title: "Eye Gesture Video Controller (EGVC)",
    category: "Computer Vision / Assistive Tech",
    domain: "Human-Computer Interaction",
    status: "GitHub 2025",
    tech: ["Python", "OpenCV", "MediaPipe Face Mesh", "HCI"],
    shortDesc: "Hands-free video navigation system using real-time iris tracking and blink gesture classification via 478-point MediaPipe Face Mesh.",
    problem: "Providing reliable hands-free media navigation for users with motor impairments requires low-latency, robust gaze vector estimation using webcam imagery.",
    approach: "Implemented real-time iris center extraction and eye-aspect-ratio (EAR) blink detection, mapping directional gaze offsets to media playback triggers. Documented in IEEE paper format.",
    model: "/models/mediapipe-face-iris.glb",
    modelInfo: "Google MediaPipe canonical 478-landmark face & iris geometry.",
    github: "https://github.com/DHANUSHKANNANS/EGVC-eye-gesture-video-controller"
  }
];

export const researchData = [
  {
    id: "paper-1",
    title: "Actuator-Health-Aware Footstep Load Redistribution for Extended Mission Life in Quadruped Robots",
    role: "1st Author",
    status: "Conference Paper Submitted",
    paperId: "Paper ID 565",
    domain: "Quadruped Control & Load Balancing",
    abstract: "Presents a proactive gait-redistribution controller that dynamically alters foot contact force distribution based on real-time actuator health feedback, extending operational lifespan in legged systems."
  },
  {
    id: "paper-2",
    title: "Quantifying Flight Stability Degradation Under Progressive Single-Rotor Thrust Loss: A PX4 SITL-Based Empirical Study",
    role: "Co-Author",
    status: "Conference Paper Submitted",
    paperId: "Paper ID 655",
    domain: "UAV Autonomy & SITL Empirical Study",
    abstract: "Empirical evaluation using PX4 SITL and Gazebo simulation to quantify quadrotor altitude and attitude stability boundaries under progressive rotor performance decay."
  },
  {
    id: "paper-3",
    title: "Multimodal Intent Prediction for Assistive Robot Control Using EEG and Monocular Vision with Transformer-Based Fusion",
    role: "1st Author",
    status: "Abstract Presented",
    venue: "i-NAME 2026",
    domain: "Assistive HRI & Multimodal AI",
    abstract: "Proposes a transformer-based fusion network combining EEG brain signals and monocular camera vision to infer user intention for assistive robot arm manipulation."
  },
  {
    id: "paper-4",
    title: "A Fair Ride Allocation System for Ride-Hailing Applications: Improving Accessibility for Remote Area Customers",
    role: "2nd Author",
    status: "Abstract Presented",
    venue: "i-NAME 2026",
    domain: "Algorithmic Fairness & Transport Systems",
    abstract: "Design and evaluation of a fair ride allocation algorithm optimizing driver dispatch routines to prevent service exclusion in low-density suburban zones."
  },
  {
    id: "paper-5",
    title: "Predictive Social Navigation for Autonomous Mobile Robots in Crowded Indian Environments Using Human Intention Prediction and Comfort-Aware Path Planning",
    role: "3rd Author",
    status: "Abstract Presented",
    venue: "i-NAME 2026",
    domain: "Social Robotics & Mobile Navigation",
    abstract: "Presents a comfort-aware path planner for mobile robots operating in dense pedestrian crowds by anticipating human movement trajectories and personal space boundaries."
  }
];

export const patentData = {
  title: "ML-based arecanut visual grading system with helical disc singulation mechanism",
  status: "Form 2 Complete Specification Drafted",
  context: "Part of the ArecaSort Project",
  funding: "Supported by ₹7 Lakh GENESIS EIR Funding & AIRAT Systems LLP Collaboration",
  highlights: [
    "Novel mechanical helical disc geometry for damage-free high-speed nut singulation",
    "Multi-spectral / RGB visual grading pipeline integrated into compact hardware frame",
    "Complete Form 2 specification drafted for Indian Patent Office filing"
  ]
};

export const experienceData = [
  {
    company: "AIRAT Systems LLP & GENESIS EIR",
    role: "Lead Developer — ArecaSort Project",
    period: "Ongoing",
    location: "Mangaluru, Karnataka",
    points: [
      "Secured industrial collaboration with AIRAT Systems LLP for machine vision sorting.",
      "Awarded ₹7 Lakh in startup funding through GENESIS - Entrepreneur-in-Residence (EIR).",
      "Building custom ML visual grading pipelines and drafting Form 2 patent specification."
    ]
  },
  {
    company: "Joy Technologies",
    role: "Content & Digital Engineering Intern",
    period: "Sep 2024 – Oct 2024",
    location: "Chennai, Tamil Nadu",
    points: [
      "Engineered technical content pipelines for the Joy of Android platform.",
      "Drove a 15% increase in organic website traffic within 90 days through data-driven technical content strategies.",
      "Collaborated with a 5-person editorial team to implement structured content workflows."
    ]
  },
  {
    company: "Sahyadri Robotics Club",
    role: "Core Team Member & Event Coordinator",
    period: "April 2025 – Present",
    location: "Mangaluru, Karnataka",
    points: [
      "Contribute to club-led robotics projects, technical mentorship, and peer build sessions.",
      "Served as Line Follower Coordinator for Synergia, a 3-day college-wide robotics event managing logistics and competition tracks."
    ]
  }
];

export const skillsData = [
  {
    category: "Robotics & Simulation",
    skills: ["ROS 2 (Jazzy)", "PX4 SITL", "Gazebo (Harmonic)", "MAVSDK-Python", "CHAMP Controller", "MuJoCo"]
  },
  {
    category: "AI & Computer Vision",
    skills: ["OpenCV", "YOLOv8", "TensorRT", "Deep Learning", "Edge AI", "MediaPipe Face Mesh"]
  },
  {
    category: "Programming & Systems",
    skills: ["C", "C++", "Python", "Assembly Language", "Linux (Ubuntu)", "Docker", "Git / GitHub", "MATLAB", "LaTeX"]
  },
  {
    category: "Hardware & Embedded",
    skills: ["NVIDIA Jetson", "JetPack SDK", "ESP32", "Arduino", "Raspberry Pi", "L298N Drivers", "Servo Control"]
  },
  {
    category: "CAD & Manufacturing",
    skills: ["SolidWorks", "Fusion 360", "Onshape", "KiCad (PCB Design)", "3D Printing", "CNC Machining"]
  },
  {
    category: "Certifications",
    skills: [
      "Prompt Engineering (Udemy 2025)",
      "Data Analytics Job Simulation (Accenture 2024)",
      "Robotics & IoT (Technical Career Education 2024)",
      "Sheet Metal Design Mastery (SolidWorks)"
    ]
  }
];

export const assetAttributions = [
  {
    asset: "6 Axis Industrial Robot Arm (robotic-arm.glb)",
    author: "Jayson Stauffer",
    license: "CC BY 4.0",
    source: "https://sketchfab.com/3d-models/6-axis-industrial-robot-arm-3ecc74c22c584b2b8295f17dedcdb89f"
  },
  {
    asset: "TurtleBot3 Burger (turtlebot3-burger.glb)",
    author: "ROBOTIS (Open Source Control, Inc.)",
    license: "Apache-2.0",
    source: "https://github.com/ROBOTIS-GIT/turtlebot3"
  },
  {
    asset: "Unitree Go2 Quadruped (unitree-go2.glb)",
    author: "Unitree Robotics",
    license: "BSD-3-Clause",
    source: "https://github.com/unitreerobotics/unitree_ros"
  },
  {
    asset: "PX4 X500 Quadrotor (px4-x500.glb)",
    author: "PX4 Autopilot contributors",
    license: "BSD-3-Clause",
    source: "https://github.com/PX4/PX4-gazebo-models"
  },
  {
    asset: "C. elegans AVA Neuron (c-elegans-neuron.glb)",
    author: "Witvliet et al. 2021 (Zhen Lab / LTRI)",
    license: "CC BY 4.0",
    source: "https://zenodo.org/record/5637219"
  },
  {
    asset: "MediaPipe Face & Iris Mesh (mediapipe-face-iris.glb)",
    author: "Google MediaPipe",
    license: "Apache-2.0",
    source: "https://github.com/google-ai-edge/mediapipe"
  },
  {
    asset: "Areca nut reference photography",
    author: "Jeevan Jose / Vinayaraj / Thamizhpparithi Maari",
    license: "CC BY-SA 4.0 / 3.0",
    source: "Wikimedia Commons Category:Areca nut"
  }
];
