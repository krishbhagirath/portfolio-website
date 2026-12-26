export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  logo: string;
  responsibilities: string[];
  github?: string;
}

export const workExperience: ExperienceItem[] = [
  {
    title: "AI/ML Engineer Intern",
    organization: "MobilitiQ",
    period: "May 2026 - Present",
    logo: "/mobilitiq.png",
    responsibilities: [
      "Sped up an Austin ride-hailing simulator 19× with A* routing and k-d tree candidate pruning",
      "Built a discrete-event EMS simulator: 6,000 calls and 300 ambulances on a 75K-node road graph in 1.8 s",
      "Trained LSTM demand forecasts on 757K+ trips and PPO policies across 128 parallel simulators, served as ONNX through FastAPI",
    ]
  },
  {
    title: "Software Engineer Intern",
    organization: "Novologic",
    period: "May 2025 - August 2025",
    logo: "/novologic.png",
    responsibilities: [
      "Cut dashboard API p95 latency from 480 to 210 ms with eager loading and composite MySQL indexes",
      "Shipped a React RAG assistant using Gemini and semantic document search, used daily by 20+ clients",
      "Moved 15+ Laravel controllers to services and repositories, taking test coverage from 65% to 100% in CI",
    ]
  },
  {
    title: "Software Developer",
    organization: "McMaster MedT",
    period: "Sept 2024 - May 2026",
    logo: "/medt.png",
    responsibilities: [
      "CradleWatch: real-time infant distress detection with MediaPipe and a Vision Transformer on a Raspberry Pi",
      "VALID: a ClinicalBERT ensemble that predicts CT scan necessity, winner of the Responsible AI Award at CUCAI 2026",
    ]
  },
  {
    title: "Software Developer",
    organization: "McMaster Aerial & Drone Robotics Club",
    period: "Oct 2025 - Present",
    logo: "/drone.png",
    github: "https://github.com/McMaster-Drone-Club",
    responsibilities: [
      "Benchmarked OpenCV HoughCircles against fine-tuned CNN detectors, reaching 95% detection accuracy within 5 m",
      "Validating autonomy logic in software-in-the-loop (SITL) simulation with DroneKit on Linux",
      "Building 2D LiDAR wall-following on a Jetson Nano as a lighter alternative to SLAM",
    ]
  },
  {
    title: "Machine Learning Project Member",
    organization: "McMaster Artificial Intelligence Society",
    period: "Oct 2025 - May 2026",
    logo: "/macai.png",
    github: "https://github.com/McMasterAI-Society/DeepFakeDetector",
    responsibilities: [
      "Fine-tuned DeiT vision transformers with MLP heads and differential learning rates, a 14% improvement",
      "Part of a 6-person team behind a CNN, ViT, FFT and gradient hybrid with up to 96.7% accuracy",
    ]
  },
  {
    title: "Software Developer - AI/ML Team",
    organization: "McMaster Exoskeleton",
    period: "Oct 2026 - Present",
    logo: "/macexo.jpg",
    github: "https://github.com/macexo/exoskeleton-ml",
    responsibilities: [
      "Trained a PyTorch TCN that maps 28 IMU and joint-angle signals to 4 hip and knee torques",
      "Added leave-one-subject-out cross-validation after finding that 1 of 15 subjects drove model selection",
      "Benchmarked ONNX Runtime 3.9× faster than PyTorch, and caught 5 integration bugs in the Raspberry Pi code",
    ]
  },
  {
    title: "Computer Vision Subteam",
    organization: "McMaster Robosub",
    period: "Feb 2025 - Sep 2025",
    logo: "/robosub.png", // Replace with Robosub logo
    responsibilities: [
      "Researched datasets and benchmarked hardware and software for vision on an autonomous underwater vehicle",
      "Worked with ROS2 and Gazebo for simulation, and PyTorch and TensorFlow for models",
    ]
  },
  {
    title: "High School Tutor",
    organization: "Self-Employed",
    period: "Sept 2021 - Present",
    logo: "/book.png", // Replace with book/education icon
    responsibilities: [
      "Tutor high school students in math, physics and computer science",
      "Focus on core concepts and problem-solving over memorizing steps",
    ]
  },
  {
    title: "Programming Lead",
    organization: "FIRST Robotics - Sabre Bytes Team 772",
    period: "Feb 2021 - Sept 2023",
    logo: "/first.png", // Replace with FIRST Robotics logo
    responsibilities: [
      "Led 10 programmers building C++/WPILib controls with CAN bus and 50 Hz PID loops",
      "Built a 4-module field-oriented swerve drive with Limelight vision, aligning to targets within ±2°",
      "Ran C++ and Java training on object-oriented design",
    ]
  }
];

export const volunteerExperience: ExperienceItem[] = [
  {
    title: "First Year Representative",
    organization: "McMaster Indian Association",
    period: "Sept 2024 - Aug 2025",
    logo: "/MIA-modified.png", // Replace with MIA logo
    responsibilities: [
      "Organized events that shared Indian culture on campus",
      "Teamed up with other student groups to get more people involved",
    ]
  },
  {
    title: "Teaching Assistant",
    organization: "UCMAS Teaching Assistant",
    period: "Sept 2022 - Sept 2024",
    logo: "/ucmas.png", // Replace with UCMAS logo
    responsibilities: [
      "Taught Arduino, circuits and C programming after being promoted from the robotics program",
      "Helped students debug their robotics builds, adapting lessons to each skill level",
    ]
  },
  {
    title: "President",
    organization: "DECA President",
    period: "Sept 2022 - June 2024",
    logo: "/deca.png", // Replace with DECA logo
    responsibilities: [
      "Led a 30-member chapter and its executive team",
      "Led a business plan that won at the provincial level in 2022–2023",
      "Set up knowledge-sharing sessions between senior executives and junior members",
    ]
  },
];

export const education: ExperienceItem[] = [
  {
    title: "Bachelor of Engineering (B.Eng) in Computer Engineering",
    organization: "McMaster University",
    period: "Sept 2024 - Present",
    logo: "/mcmaster.png", // Replace with McMaster logo
    responsibilities: [
      "3.9 / 4.0 GPA",
      "Dean’s Honour List in first year",
      "$20,000+ in entrance scholarships",
    ]
  },
  {
    title: "Ontario Secondary School Diploma (OSSD)",
    organization: "Sandwich Secondary School",
    period: "Sep 2020 - Jun 2024",
    logo: "/sandwich.png", // Replace with school logo
    responsibilities: [
      "98%+ average across all four years",
      "Led the robotics programming team and the DECA chapter",
      "Varsity soccer captain and peer tutor",
    ]
  }
];
