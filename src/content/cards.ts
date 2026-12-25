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
    id: "valid", cover: "/cards/valid.webp", caption: "Predicts whether an ER patient needs a CT scan.",
    about: "Helps emergency staff decide whether a patient needs a CT scan, using what is already known at triage.",
    points: [
      "Reads written clinical notes and patient vitals together, built from 127,000+ hospital records",
      "About 88% recall and 91% precision, tuned to avoid missing patients who need a scan",
      "Won the Responsible AI Award at CUCAI, out of 70+ teams",
    ],
    tools: "Python, PyTorch, scikit-learn, XGBoost",
  },
  {
    id: "partnerup", cover: "/cards/partnerup.webp", caption: "Matches McMaster students with lab partners using their Mosaic schedule.",
    about: "Takes the scramble out of finding a lab partner by matching you with classmates in the same section.",
    points: [
      "Imports your timetable from Mosaic, so there is nothing to type in",
      "Shows classmates in your lab or tutorial, and lets you send and accept requests",
      "Tested by more than 25 students before launch",
    ],
    tools: "Next.js, TypeScript, PostgreSQL, Playwright, GCP",
  },
  {
    id: "neuracore", cover: "/neuracore.svg", caption: "A neural network accelerator chip design with its own compiler.",
    about: "A chip design, written from scratch, that runs small neural networks directly in hardware.",
    points: [
      "Runs up to 8 calculations at once, about 7 times faster than one at a time",
      "My compiler takes a trained PyTorch model and prepares it for the hardware",
      "Every simulated test matched the Python version exactly",
    ],
    tools: "SystemVerilog, Python, ONNX, PyTorch, Verilator",
  },
  {
    id: "resumax", cover: "/cards/resumax.webp", caption: "Builds a one-page resume to fit any job posting.",
    about: "A Chrome extension that picks the parts of your experience that fit a job posting and lays them out on one page.",
    points: [
      "Works on LinkedIn, Greenhouse, Workday and most company career pages",
      "Only uses points you wrote, and lets you swap or reword them before the PDF is made",
      "Adjusts the layout until it fills exactly one page. All 110 test resumes fit",
    ],
    tools: "Python, FastAPI, JavaScript, LaTeX",
  },
  {
    id: "deepfakedetector", cover: "/cards/dfd.webp", caption: "Spots AI-generated images.",
    about: "A tool that spots AI-generated images and shows what gave them away, built with a team of 6 at McMaster AI Society.",
    points: [
      "Looks at fine texture, the whole scene, and hidden patterns people can’t see",
      "Up to 96.7% accuracy on public benchmarks",
      "Heatmaps highlight the parts of the image that led to the answer",
    ],
    tools: "Python, PyTorch, Vision Transformers",
  },
  {
    id: "cradlewatch", cover: "/cards/cradle.webp", caption: "A baby monitor that notices distress and alerts parents.",
    about: "A baby monitor that watches for signs of distress and alerts parents right away, built with McMaster’s medical engineering team.",
    points: [
      "Tracks the baby’s face on camera and uses a Vision Transformer to recognize fear, sadness and distress",
      "Runs on a Raspberry Pi, with a camera that pans and tilts on its own motors",
      "Texts parents automatically and streams live video to a simple web page",
    ],
    tools: "Python, MediaPipe, OpenCV, Flask, Raspberry Pi",
    links: [{ label: "GitHub", url: "https://github.com/krishbhagirath/baby-monitoring-MED-T" }, { label: "Presentation", url: "/cradlewatch.pdf" }],
  },
  {
    id: "nbamatchpredictor", cover: "/cards/courtml.webp", caption: "Predicts NBA games every day.",
    about: "Predicts who will win each NBA game and shows the numbers behind the pick.",
    points: [
      "Trained on more than 17,000 games from over 8 seasons",
      "Runs by itself every morning at 6 and publishes that day’s win probabilities",
      "Compares each team’s last 10 games side by side, so you can see where one has the edge",
    ],
    tools: "Python, scikit-learn, Next.js",
    links: [{ label: "Live site", url: "https://courtml.vercel.app/" }, { label: "GitHub", url: "https://github.com/krishbhagirath/nba-match-predictor" }],
  },
  {
    id: "gitcheck", cover: "/cards/gitcheck.webp", caption: "Checks hackathon claims against GitHub history.",
    about: "Helps hackathon judges check that a project does what it claims and was built during the event.",
    points: [
      "AI agents compare the features listed on Devpost with the actual code on GitHub",
      "Checks commit times against the hackathon’s start and end",
      "Judges review every submission from one dashboard with secure sign-in",
    ],
    tools: "Next.js, Python, FastAPI, LangGraph, Gemini",
  },
  {
    id: "fpga-image-decompressor", cover: "/cards/fpga.webp", caption: "Turns compressed image data back into a picture.",
    about: "A chip design that rebuilds a compressed image and shows it on a screen, made with a partner for a digital systems course.",
    points: [
      "Handles two of the three decoding stages: rebuilding the image block by block, then converting it to full colour",
      "Keeps its multipliers busy 99% of the time, above the course’s 97.5% target",
      "Runs at 50 MHz, and matched the software version exactly in simulation",
    ],
    tools: "SystemVerilog, Quartus, Questa, DE2-115 FPGA",
  },
  {
    id: "spatial-mapper", cover: "/cards/spatial.webp", caption: "Spins a sensor to scan rooms in 3D.",
    about: "A spinning distance sensor that measures the room around it and rebuilds it in 3D.",
    points: [
      "A motor turns the sensor through a full 360°, taking 32 readings per scan",
      "Written in embedded C, keeping the motor, sensor and data link in step",
      "Stacks several scans into a 3D point cloud in MATLAB, with timing checked on an oscilloscope",
    ],
    tools: "C, MSP432 microcontroller, MATLAB",
  },
  {
    id: "hiready", cover: "/cards/hiready.webp", caption: "An AI mock interviewer with live feedback.",
    about: "Practice interviews with an AI that talks to you, then tells you how you did.",
    points: [
      "Asks both behavioural and technical questions out loud, in a lifelike voice",
      "Uses your webcam to pick up on signs of stress while you answer",
      "Ends with a report on what you said and how calmly you said it",
    ],
    tools: "C++, Next.js, Gemini, ElevenLabs, Presage",
  },
  {
    id: "fridgemind", cover: "/cards/stm.webp", caption: "Guesses when your groceries will run out.",
    about: "Scan groceries as you use them, and it estimates when each one will run out.",
    points: [
      "An STM32 board reads the barcode scanner and keeps the inventory, with no operating system",
      "Built so a loose wire or a crashed Wi-Fi board can’t stop you from scanning",
      "The prediction model is small enough to run as ten multiplications, and was about 3 days off on average in simulated tests",
    ],
    tools: "C, STM32, ESP32, Python, Firebase",
  },
  {
    id: "pawgress", cover: "/cards/paw.webp", caption: "A habit tracker that plays like a game.",
    about: "A habit tracker where a cartoon dog grows as you stick to your goals. Made at DeltaHacks XI.",
    points: [
      "You write about your day in your own words, and it replies with personal advice",
      "The dog changes as you make progress, which makes it easier to keep going",
      "Built in React Native, so one app can work on iPhone and Android",
    ],
    tools: "React Native, Cohere, Node.js",
    links: [{ label: "Devpost", url: "https://devpost.com/software/pawgress-t78w9h" }],
  },
  {
    id: "intellipark", cover: "/cards/park.webp", caption: "Finds open parking spots and guides you there.",
    about: "A model parking lot that knows which spots are free and controls its own gate.",
    points: [
      "Won first place at the UCMAS Robotics Innovation Competition",
      "Ultrasonic sensors detect parked cars, and a screen shows how many spots are left",
      "Later grew into a full business plan for a DECA entrepreneurship competition",
    ],
    tools: "Arduino, ultrasonic sensors, servo motors",
    links: [{ label: "Business report", url: "/decareport.pdf" }],
  },
  {
    id: "programmable-logic-design", cover: "/cards/logic.webp", caption: "Digital logic labs, from breadboard to FPGA.", title: "Programmable Logic",
    about: "A set of digital logic labs, starting with single gates and ending with working FPGA designs.",
    points: [
      "Built every basic gate from NAND chips and measured how fast they respond",
      "Designed adders, multiplexers, counters and shift registers",
      "Ran Verilog designs on a DE10 FPGA board",
    ],
    tools: "Verilog, Quartus, DE10 FPGA",
    links: [{ label: "Lab reports", url: "https://drive.google.com/drive/folders/1f5j9WMxIzEll9RHo5fb3HrEXittdcKEK?usp=drive_link" }],
  },
  {
    id: "terminal-snake", cover: "/cards/snake.webp", caption: "Snake in the terminal, written in C++.", title: "Terminal Snake",
    about: "The classic Snake game, playable in a terminal window.",
    points: [
      "The snake, board and food are separate classes, which keeps the code easy to follow",
      "Handles input, collisions and scoring in its own game loop",
      "Built to practice managing memory by hand in C++",
    ],
    tools: "C++",
  },
  {
    id: "airport", cover: "/cards/air.webp", caption: "A luggage mover built with CAD and Python.", title: "Airport System",
    about: "A first-year team project that sorts and moves airport luggage with little human help.",
    points: [
      "Reads each bag’s barcode, then a robot arm sorts it",
      "A custom ramp mechanism, designed in CAD and then 3D printed or laser cut, moves the bags",
      "Redesigned the ramp several times over 9 weeks to fix problems with alignment and retraction",
    ],
    tools: "Python, Autodesk Inventor",
    links: [{ label: "Full write-up", url: "https://bhagirak.wixsite.com/portfolio1p13/portfolio" }],
  },
  {
    id: "clipcall", cover: "/cards/clip.webp", caption: "A cane attachment for hands-free phone calls.",
    about: "A phone holder for a cane, designed for a client with Usher syndrome who needed a hand free while walking.",
    points: [
      "Keeps the phone in view for directions and calls without letting go of the cane",
      "Uses Velcro straps and a MagSafe mount, so it is easy to attach with limited dexterity",
      "Started as a smart cane with sensors, then became a simpler design we could finish well in 6 weeks",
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
