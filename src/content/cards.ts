import { projects } from "./projects";

/**
 * What each project card shows, in display order: a cover image, a caption, and the details for its pop-up.
 * Titles, badges and links come from projects.ts unless they are set here.
 */
interface Card {
  id: string;
  cover: string;
  caption: string;
  about: string;
  points: string[];
  tools: string;
  title?: string;
  links?: { label: string; url: string }[];
}

const cards: Card[] = [
  {
    id: "valid", cover: "/cards/valid.webp", caption: "Predicts CT scan necessity at ER triage.",
    about: "A multimodal model that predicts whether an ER patient needs a CT scan, from triage notes and vitals.",
    points: [
      "ClinicalBERT note embeddings and patient vitals feed an MLP, Random Forest and XGBoost ensemble",
      "91% precision and 88% recall, tuned to minimize false negatives, on 127K+ MIMIC-IV records",
      "Won the Responsible AI Award at CUCAI among 70+ teams",
    ],
    tools: "Python, PyTorch, scikit-learn, XGBoost, ClinicalBERT",
  },
  {
    id: "partnerup", cover: "/cards/partnerup.webp", caption: "Matches McMaster students with lab partners using their Mosaic schedule.",
    about: "A full-stack web app that matches McMaster students with partners in the same lab or tutorial section.",
    points: [
      "A Playwright worker on a GCP VM scrapes and deduplicates Mosaic schedules into PostgreSQL",
      "The job queue is capped at 2 headless browsers to stay within the VM’s memory",
      "Auth.js sign-in limited to @mcmaster.ca accounts, tested by 25+ users before launch",
    ],
    tools: "Next.js, TypeScript, Prisma, PostgreSQL, Playwright, GCP",
  },
  {
    id: "neuracore", cover: "/neuracore.svg", caption: "An INT8 neural network accelerator with its own ONNX compiler.",
    about: "A SystemVerilog accelerator that runs whole fully connected networks on chip, up to 4 layers from one start pulse.",
    points: [
      "Scales from 1 to 8 parallel MAC lanes, with a 7.1× speedup at 8 lanes across 5 models",
      "My compiler quantizes ONNX models to INT8 and generates the weights and layer table",
      "RTL is bit-exact against a Python golden model in cocotb, and meets 50 MHz timing for a Cyclone IV FPGA",
    ],
    tools: "SystemVerilog, Python, PyTorch, ONNX, cocotb, Verilator, Quartus",
  },
  {
    id: "resumax", cover: "/cards/resumax.webp", caption: "Tailors a one-page LaTeX resume to any job posting.",
    about: "A Chrome extension and local FastAPI server that rank your experience against a job posting and compile a one-page PDF.",
    points: [
      "Matches bullets to job requirements with bge-small embeddings on ONNX Runtime, fully offline",
      "A budgeted greedy planner picks points for coverage and penalizes redundancy",
      "A closed-loop LaTeX optimizer measures the real PDF and refits it: 110 of 110 resumes landed on one page",
    ],
    tools: "Python, FastAPI, JavaScript, ONNX Runtime, LaTeX",
  },
  {
    id: "deepfakedetector", cover: "/cards/dfd.webp", caption: "Detects AI-generated images with a 4-branch model.",
    about: "A hybrid model that detects AI-generated images and explains its predictions, built by a 6-person McMaster AI Society team.",
    points: [
      "Fuses CNN, Vision Transformer, FFT and gradient features to generalize across image generators",
      "Up to 96.7% accuracy on AI-GenBench and OpenFake. Fine-tuning DeiT improved the ViT by 14%",
      "Next.js and FastAPI web app with Grad-CAM heatmaps for each prediction",
    ],
    tools: "Python, PyTorch, DeiT, FastAPI, Next.js",
  },
  {
    id: "cradlewatch", cover: "/cards/cradle.webp", caption: "A Raspberry Pi baby monitor that detects distress.",
    about: "An infant monitor that detects facial distress on a Raspberry Pi and texts caregivers, built with McMaster MedT.",
    points: [
      "MediaPipe Face Mesh tracks facial landmarks, and a fine-tuned Vision Transformer classifies emotion",
      "A PCA9685 PWM driver controls the dual-axis pan-tilt camera, with sensors read over I²C",
      "Flask streams live video, and Twilio sends an SMS when distress is detected",
    ],
    tools: "Python, MediaPipe, OpenCV, Flask, Raspberry Pi",
    links: [{ label: "GitHub", url: "https://github.com/krishbhagirath/baby-monitoring-MED-T" }, { label: "Presentation", url: "/cradlewatch.pdf" }],
  },
  {
    id: "nbamatchpredictor", cover: "/cards/courtml.webp", caption: "Predicts NBA games every day.",
    about: "An NBA win probability model with a daily automated pipeline and a dashboard that explains each pick.",
    points: [
      "HistGradientBoostingClassifier trained on 17,000+ games across 8+ seasons",
      "The pipeline runs by itself at 6 every morning and publishes that day’s win probabilities",
      "Features join each team’s 10-game rolling averages, charted side by side with the Four Factors",
    ],
    tools: "Python, scikit-learn, React, Chart.js",
    links: [{ label: "Live site", url: "https://courtml.vercel.app/" }, { label: "GitHub", url: "https://github.com/krishbhagirath/nba-match-predictor" }],
  },
  {
    id: "gitcheck", cover: "/cards/gitcheck.webp", caption: "Checks hackathon claims against GitHub history.",
    about: "A multi-agent system that verifies hackathon submissions by comparing Devpost claims with the GitHub repo.",
    points: [
      "LangGraph coordinates the agents, and a Gemini agent checks each claimed feature against the code",
      "Audits commits, languages and file trees through the GitHub REST API, without cloning",
      "Commit timelines are checked against the event window, with a validation score for judges",
    ],
    tools: "LangGraph, Gemini, Python, FastAPI, Next.js",
  },
  {
    id: "fpga-image-decompressor", cover: "/cards/fpga.webp", caption: "Rebuilds compressed images in SystemVerilog.",
    about: "A hardware decoder project for a custom compressed image format (.mic20), targeting a Cyclone IV FPGA with 224×168 VGA output. Built with a partner.",
    points: [
      "The format decodes in three stages: lossless decoding and dequantization, inverse DCT, then chroma upsampling and YUV-to-RGB",
      "Our SystemVerilog IDCT overlaps fetch, compute and write for 99% multiplier utilization, and the colour stage outputs 4 pixels every 12 cycles",
      "Both match the software model exactly in simulation and meet 50 MHz timing",
    ],
    tools: "SystemVerilog, Quartus, Questa, DE2-115",
  },
  {
    id: "spatial-mapper", cover: "/cards/spatial.webp", caption: "Maps rooms in 3D with a time-of-flight sensor.",
    about: "An embedded scanner that rotates a VL53L1X time-of-flight sensor and rebuilds the room as a 3D point cloud.",
    points: [
      "Register-level I²C and GPIO drivers on an MSP432 capture 32 points per 360° scan",
      "Streams data over UART at 115200 baud, synchronized with the motor",
      "MATLAB turns successive scans into an XYZ point cloud, with calibration verified on an oscilloscope",
    ],
    tools: "C, MSP432E401Y, VL53L1X, MATLAB",
  },
  {
    id: "hiready", cover: "/cards/hiready.webp", caption: "An AI mock interviewer that reads stress signals.",
    about: "A voice-driven mock interviewer that gives feedback on both your answers and your stress levels.",
    points: [
      "The Presage C++ SDK extracts physiological stress signals from the webcam",
      "Google Speech-to-Text transcribes answers live, and ElevenLabs voices the interviewer",
      "REST services send the transcript and stress data to Gemini for personalized feedback",
    ],
    tools: "C++, Next.js, Gemini, ElevenLabs, Presage",
  },
  {
    id: "fridgemind", cover: "/cards/stm.webp", caption: "Predicts when your groceries will run out.",
    about: "A bare-metal STM32 pantry tracker that scans barcodes and predicts how many days each item will last.",
    points: [
      "Interrupt-driven UART and a ring buffer keep scanning non-blocking, with no RTOS",
      "The ESP32 link has a timeout on every state, and events carry absolute quantities so a reboot self-heals",
      "Linear regression (2.99-day MAE on simulated data) beat gradient boosting and runs as 10 multiply-adds in C",
    ],
    tools: "C, STM32, ESP32, Python, Firebase",
  },
  {
    id: "pawgress", cover: "/cards/paw.webp", caption: "A gamified habit tracker with AI coaching.",
    about: "A React Native habit tracker where a dog avatar evolves with your progress, built at DeltaHacks XI.",
    points: [
      "The Cohere API turns free-text daily entries into personalized habit coaching",
      "AsyncStorage keeps habit and avatar state on the device",
      "One React Native codebase for iOS and Android",
    ],
    tools: "React Native, Cohere API, Node.js",
    links: [{ label: "Devpost", url: "https://devpost.com/software/pawgress-t78w9h" }],
  },
  {
    id: "intellipark", cover: "/cards/park.webp", caption: "An Arduino parking lot that tracks open spots.",
    about: "A smart parking prototype that detects open spots and controls its own entry gate.",
    points: [
      "Ultrasonic sensors on an Arduino Uno detect cars and update availability on an LCD",
      "Servo motors drive the entry and exit gates based on spot status",
      "Won 1st place at the UCMAS Robotics Innovation Competition, then became a DECA business plan",
    ],
    tools: "Arduino, ultrasonic sensors, servo motors, LCD",
    links: [{ label: "Business report", url: "/decareport.pdf" }],
  },
  {
    id: "programmable-logic-design", cover: "/cards/logic.webp", caption: "Digital logic labs, from breadboard to FPGA.", title: "Programmable Logic",
    about: "A series of digital logic labs, from NAND-only gates on a breadboard to Verilog on an FPGA.",
    points: [
      "Built 4-bit adder/subtractors with 2’s complement, using K-maps to minimize the logic",
      "Wrote a decoder and 7-segment display driver in Verilog for a DE10 FPGA",
      "Designed shift registers and counters, and measured gate delay and EEPROM access time",
    ],
    tools: "Verilog, Quartus, DE10 FPGA, oscilloscope",
    links: [{ label: "Lab reports", url: "https://drive.google.com/drive/folders/1f5j9WMxIzEll9RHo5fb3HrEXittdcKEK?usp=drive_link" }],
  },
  {
    id: "terminal-snake", cover: "/cards/snake.webp", caption: "Snake in the terminal, written in C++.", title: "Terminal Snake",
    about: "A terminal version of Snake, built around object-oriented design in C++.",
    points: [
      "Separate classes for the snake, board and food",
      "Custom game loop for input, collision rules and scoring",
      "Manual memory management",
    ],
    tools: "C++",
  },
  {
    id: "airport", cover: "/cards/air.webp", caption: "Sorts and moves luggage with a robot arm.", title: "Airport System",
    about: "A semi-autonomous luggage system built in 9 weeks for McMaster’s first-year engineering design course.",
    points: [
      "Python scripts drive a Q-arm robot that reads barcodes and sorts each bag",
      "Rotary actuators and a custom ramp, modeled in Autodesk Inventor, move the luggage",
      "Redesigned the 3D-printed and laser-cut parts to fix ramp alignment and retraction",
    ],
    tools: "Python, Q-arm, Autodesk Inventor",
    links: [{ label: "Full write-up", url: "https://bhagirak.wixsite.com/portfolio1p13/portfolio" }],
  },
  {
    id: "clipcall", cover: "/cards/clip.webp", caption: "A cane-mounted phone holder for hands-free calls.",
    about: "A cane-mounted phone holder designed for a client with Usher syndrome.",
    points: [
      "Iterated in Autodesk Inventor, simplifying the clamp for comfort and 3D printing",
      "Compared concepts with design matrices and morph charts",
      "Velcro straps and a MagSafe mount suit limited dexterity",
    ],
    tools: "Autodesk Inventor, 3D printing",
    links: [{ label: "Full write-up", url: "https://bhagirak.wixsite.com/portfolio1p13/copy-of-project-1" }],
  },
];

/** How many cards show before "Show more". */
export const CARDS_SHOWN = 9;

export const projectCards = cards.flatMap((card) => {
  const project = projects.find((p) => p.id === card.id);
  if (!project) return [];
  return [{
    id: card.id,
    cover: card.cover,
    caption: card.caption,
    title: card.title ?? project.title,
    badge: project.badge,
    about: card.about,
    points: card.points,
    tools: card.tools,
    links: card.links ?? project.externalLinks ?? [],
  }];
});
