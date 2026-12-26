import { projects } from "./projects";

export const projectTypes = ["ML", "Software", "Hardware"] as const;
export type ProjectType = (typeof projectTypes)[number];

/**
 * What each project card shows, in display order: a cover image, a caption, and the details for its pop-up.
 * Titles, badges and links come from projects.ts unless they are set here.
 */
interface Card {
  id: string;
  /** Which filters show this card. */
  types: ProjectType[];
  cover: string;
  caption: string;
  about: string;
  /** Text between ** marks is bold. */
  points: string[];
  tools: string;
  title?: string;
  links?: { label: string; url: string }[];
}

const cards: Card[] = [
  {
    id: "valid", types: ["ML"], cover: "/cards/valid.webp", caption: "Predicts CT scan necessity at ER triage.",
    about: "A multimodal model that predicts at ER triage whether a patient needs a CT scan, to cut unnecessary imaging and radiation.",
    points: [
      "**91% precision and 88% recall** (weighted) on 127K+ MIMIC-IV visits, with an MLP, Random Forest and XGBoost ensemble",
      "**90% of needed scans caught** by XGBoost, though only 11% of visits need one",
      "**No data leakage:** ClinicalBERT labels past reports, and prediction sees only triage data",
      "**Responsible AI Award** at CUCAI, among 70+ teams",
    ],
    tools: "Python, PyTorch, scikit-learn, XGBoost, ClinicalBERT",
  },
  {
    id: "partnerup", types: ["Software"], cover: "/cards/partnerup.webp", caption: "Matches McMaster students with lab partners using their Mosaic schedule.",
    about: "A full-stack web app that matches McMaster students with partners in the same lab or tutorial section.",
    points: [
      "**Playwright worker on a GCP VM** scrapes and deduplicates Mosaic schedules into PostgreSQL",
      "**Job queue capped at 2 headless browsers** to stay within the VM’s memory",
      "**Tested by 25+ users** before launch, with Auth.js sign-in limited to @mcmaster.ca accounts",
    ],
    tools: "Next.js, TypeScript, Prisma, PostgreSQL, Playwright, GCP",
  },
  {
    id: "neuracore", types: ["ML", "Hardware"], cover: "/cards/neuracore.webp", caption: "An INT8 neural network accelerator with its own ONNX compiler.",
    about: "A SystemVerilog accelerator that runs whole fully connected networks on chip, up to 4 layers from one start pulse.",
    points: [
      "**7.1× speedup** from 1 to 8 parallel MAC lanes, across 5 models",
      "**Custom compiler** quantizes ONNX models to INT8 and generates the weights and layer table",
      "**Bit-exact RTL** against a Python golden model in cocotb, meeting 50 MHz timing for a Cyclone IV FPGA",
    ],
    tools: "SystemVerilog, Python, PyTorch, ONNX, cocotb, Verilator, Quartus",
  },
  {
    id: "resumax", types: ["ML", "Software"], cover: "/cards/resumax.webp", caption: "Tailors a one-page LaTeX resume to any job posting.",
    about: "A Chrome extension and local FastAPI server that rank your experience against a job posting and compile a one-page PDF.",
    points: [
      "**110 of 110 resumes landed on one page**, using a closed-loop LaTeX optimizer that measures the real PDF and refits it",
      "**Fully offline matching** of bullets to job requirements, with bge-small embeddings on ONNX Runtime",
      "**Budgeted greedy planner** picks points for coverage and penalizes redundancy",
    ],
    tools: "Python, FastAPI, JavaScript, ONNX Runtime, LaTeX",
  },
  {
    id: "deepfakedetector", types: ["ML"], cover: "/cards/dfd.webp", caption: "Detects AI-generated images with a 4-branch model.",
    about: "A four-branch model that detects AI-generated images and shows which regions drove each prediction.",
    points: [
      "**97.2% accuracy** fusing ViT, DeiT, EfficientNet and gradient CNN branches, on held-out GPT-4o, Gemini and Bing images",
      "**0.945 AUROC across 36 generators** on 4,697 AI-GenBench images",
      "**18% gain over a frozen ViT** from fine-tuning DeiT with differential learning rates",
      "**Live web app** with heatmaps of what drove each result",
    ],
    tools: "Python, PyTorch, DeiT, FastAPI, React",
  },
  {
    id: "cradlewatch", types: ["ML", "Hardware"], cover: "/cards/cradle.webp", caption: "A Raspberry Pi baby monitor that detects distress.",
    about: "An infant monitor that detects facial distress on a Raspberry Pi and texts caregivers, built with McMaster MedT.",
    points: [
      "**Fine-tuned Vision Transformer** classifies emotion, with MediaPipe Face Mesh tracking facial landmarks",
      "**Dual-axis pan-tilt camera** driven by a PCA9685 PWM driver, with sensors read over I²C",
      "**Live video and SMS alerts** through Flask and Twilio when distress is detected",
    ],
    tools: "Python, MediaPipe, OpenCV, Flask, Raspberry Pi",
    links: [{ label: "GitHub", url: "https://github.com/krishbhagirath/baby-monitoring-MED-T" }, { label: "Presentation", url: "/cradlewatch.pdf" }],
  },
  {
    id: "nbamatchpredictor", types: ["ML"], cover: "/cards/courtml.webp", caption: "Predicts NBA games every day.",
    about: "An NBA win probability model with a daily automated pipeline and a dashboard that explains each pick.",
    points: [
      "**17,000+ games** across 8+ seasons train a HistGradientBoostingClassifier",
      "**Runs by itself at 6 every morning** and publishes that day’s win probabilities",
      "**10-game rolling averages** for each team, charted side by side with the Four Factors",
    ],
    tools: "Python, scikit-learn, React, Chart.js",
    links: [{ label: "Live site", url: "https://courtml.vercel.app/" }, { label: "GitHub", url: "https://github.com/krishbhagirath/nba-match-predictor" }],
  },
  {
    id: "gitcheck", types: ["Software"], cover: "/cards/gitcheck.webp", caption: "Checks hackathon claims against GitHub history.",
    about: "A multi-agent system that verifies hackathon submissions by comparing Devpost claims with the GitHub repo.",
    points: [
      "**LangGraph agents** split the work, with a Gemini agent checking each claimed feature against the code",
      "**No cloning needed:** commits, languages and file trees are audited through the GitHub REST API",
      "**Validation score for judges**, with commit timelines checked against the event window",
    ],
    tools: "LangGraph, Gemini, Python, FastAPI, Next.js",
  },
  {
    id: "fpga-image-decompressor", types: ["Hardware"], cover: "/cards/fpga.webp", caption: "Rebuilds compressed images in SystemVerilog.",
    about: "A hardware decoder project for a custom compressed image format (.mic20), targeting a Cyclone IV FPGA with 224×168 VGA output. Built with a partner.",
    points: [
      "**99% multiplier utilization** in our SystemVerilog IDCT, which overlaps fetch, compute and write",
      "**4 pixels every 12 cycles** from the colour stage, which upsamples chroma and converts YUV to RGB",
      "**Exact match with the software model** in simulation for both, meeting 50 MHz timing",
    ],
    tools: "SystemVerilog, Quartus, Questa, DE2-115",
  },
  {
    id: "spatial-mapper", types: ["Hardware"], cover: "/cards/spatial.webp", caption: "Maps rooms in 3D with a time-of-flight sensor.",
    about: "An embedded scanner that rotates a VL53L1X time-of-flight sensor and rebuilds the room as a 3D point cloud.",
    points: [
      "**32 points per 360° scan**, captured by register-level I²C and GPIO drivers on an MSP432",
      "**115200 baud UART stream**, synchronized with the motor",
      "**XYZ point cloud in MATLAB** from successive scans, with calibration verified on an oscilloscope",
    ],
    tools: "C, MSP432E401Y, VL53L1X, MATLAB",
  },
  {
    id: "hiready", types: ["Software"], cover: "/cards/hiready.webp", caption: "An AI mock interviewer that reads stress signals.",
    about: "A voice-driven mock interviewer that gives feedback on both your answers and your stress levels.",
    points: [
      "**Stress signals from a webcam**, extracted with the Presage C++ SDK",
      "**Live voice interview** with Google Speech-to-Text and an ElevenLabs interviewer",
      "**Personalized feedback** from Gemini, using both the transcript and the stress data",
    ],
    tools: "C++, Next.js, Gemini, ElevenLabs, Presage",
  },
  {
    id: "fridgemind", types: ["Hardware"], cover: "/cards/stm.webp", caption: "Predicts when your groceries will run out.",
    about: "A bare-metal STM32 pantry tracker that scans barcodes and predicts how many days each item will last.",
    points: [
      "**Non-blocking scanning with no RTOS**, using interrupt-driven UART and a ring buffer",
      "**Self-heals after a reboot:** ESP32 events carry absolute quantities, and every link state has a timeout",
      "**2.99-day MAE** on simulated data: linear regression beat gradient boosting and runs as 10 multiply-adds in C",
    ],
    tools: "C, STM32, ESP32, Python, Firebase",
  },
  {
    id: "pawgress", types: ["Software"], cover: "/cards/paw.webp", caption: "A gamified habit tracker with AI coaching.",
    about: "A React Native habit tracker where a dog avatar evolves with your progress, built at DeltaHacks XI.",
    points: [
      "**Personalized habit coaching** from free-text daily entries, through the Cohere API",
      "**On-device storage** of habits and avatar state with AsyncStorage",
      "**One React Native codebase** for iOS and Android",
    ],
    tools: "React Native, Cohere API, Node.js",
    links: [{ label: "Devpost", url: "https://devpost.com/software/pawgress-t78w9h" }],
  },
  {
    id: "intellipark", types: ["Hardware"], cover: "/cards/park.webp", caption: "An Arduino parking lot that tracks open spots.",
    about: "A smart parking prototype that detects open spots and controls its own entry gate.",
    points: [
      "**1st place** at the UCMAS Robotics Innovation Competition, then became a DECA business plan",
      "**Ultrasonic car detection** on an Arduino Uno, with live availability on an LCD",
      "**Servo-driven gates** that open and close based on spot status",
    ],
    tools: "Arduino, ultrasonic sensors, servo motors, LCD",
    links: [{ label: "Business report", url: "/decareport.pdf" }],
  },
  {
    id: "programmable-logic-design", types: ["Hardware"], cover: "/cards/logic.webp", caption: "Digital logic labs, from breadboard to FPGA.", title: "Programmable Logic",
    about: "A series of digital logic labs, from NAND-only gates on a breadboard to Verilog on an FPGA.",
    points: [
      "**4-bit adder/subtractors** with 2’s complement, minimized using K-maps",
      "**7-segment display driver** and decoder in Verilog for a DE10 FPGA",
      "**Shift registers and counters**, with measured gate delay and EEPROM access time",
    ],
    tools: "Verilog, Quartus, DE10 FPGA, oscilloscope",
    links: [{ label: "Lab reports", url: "https://drive.google.com/drive/folders/1f5j9WMxIzEll9RHo5fb3HrEXittdcKEK?usp=drive_link" }],
  },
  {
    id: "terminal-snake", types: ["Software"], cover: "/cards/snake.webp", caption: "Snake in the terminal, written in C++.", title: "Terminal Snake",
    about: "A terminal version of Snake, built around object-oriented design in C++.",
    points: [
      "**Separate classes** for the snake, board and food",
      "**Custom game loop** for input, collision rules and scoring",
      "**Manual memory management**",
    ],
    tools: "C++",
  },
  {
    id: "airport", types: ["Hardware"], cover: "/cards/air.webp", caption: "Sorts and moves luggage with a robot arm.", title: "Airport System",
    about: "A semi-autonomous luggage system built in 9 weeks for McMaster’s first-year engineering design course.",
    points: [
      "**Q-arm robot** driven by Python scripts reads barcodes and sorts each bag",
      "**Custom ramp and rotary actuators**, modeled in Autodesk Inventor, move the luggage",
      "**Redesigned 3D-printed and laser-cut parts** to fix ramp alignment and retraction",
    ],
    tools: "Python, Q-arm, Autodesk Inventor",
    links: [{ label: "Full write-up", url: "https://bhagirak.wixsite.com/portfolio1p13/portfolio" }],
  },
  {
    id: "clipcall", types: ["Hardware"], cover: "/cards/clip.webp", caption: "A cane-mounted phone holder for hands-free calls.",
    about: "A cane-mounted phone holder designed for a client with Usher syndrome.",
    points: [
      "**Suits limited dexterity**, with Velcro straps and a MagSafe mount",
      "**Simplified clamp** for comfort and 3D printing, iterated in Autodesk Inventor",
      "**Compared concepts** with design matrices and morph charts",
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
    types: card.types,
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
