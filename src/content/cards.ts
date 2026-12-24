import { projects } from "./projects";

/**
 * What each project card shows, in display order: a cover image, a caption, and two or three short points for the pop-up.
 * Titles, badges and links come from projects.ts unless they are set here.
 */
interface Card {
  id: string;
  cover: string;
  caption: string;
  points: string[];
  title?: string;
  links?: { label: string; url: string }[];
}

const cards: Card[] = [
  {
    id: "partnerup", cover: "/cards/partnerup.webp", caption: "Matches McMaster students with lab partners using their Mosaic schedule.",
    points: ["Imports your timetable from Mosaic", "Finds classmates in the same lab or tutorial", "Only open to McMaster accounts"],
  },
  {
    id: "valid", cover: "/cards/valid.webp", caption: "Predicts whether an ER patient needs a CT scan.",
    points: ["Reads clinical notes and patient vitals together", "About 88% recall and 91% precision", "Tuned to avoid missing patients who need a scan"],
  },
  {
    id: "neuracore", cover: "/neuracore.svg", caption: "A neural network accelerator chip design with its own compiler.",
    points: ["Runs four calculations at once", "Turns a trained model into files the hardware can load", "Matched the Python version exactly in all 200 tests"],
  },
  {
    id: "resumax", cover: "/resumax.svg", caption: "Tailors a one-page resume to any job post in about 17 seconds.",
    points: ["Uses one AI call per resume", "Fit all 110 generated resumes on one page", "Lets you edit before it builds"],
  },
  {
    id: "deepfakedetector", cover: "/cards/dfd.webp", caption: "Spots AI-generated images.",
    points: ["Built with a team of 6 at McMaster AI Society", "Combines three ways of spotting fakes", "Heatmaps show what gave the image away"],
  },
  {
    id: "cradlewatch", cover: "/cards/cradle.webp", caption: "A baby monitor that notices distress and alerts parents.",
    points: ["Reads a baby’s facial expressions on camera", "Runs on a Raspberry Pi", "Texts parents when it spots distress"],
    links: [{ label: "GitHub", url: "https://github.com/krishbhagirath/baby-monitoring-MED-T" }, { label: "Presentation", url: "/cradlewatch.pdf" }],
  },
  {
    id: "nbamatchpredictor", cover: "/cards/courtml.webp", caption: "Predicts NBA games every day.",
    points: ["Trained on 17,000+ games from 8 seasons", "Makes new predictions every morning", "Shows why one team has the edge"],
    links: [{ label: "Live site", url: "https://courtml.vercel.app/" }, { label: "GitHub", url: "https://github.com/krishbhagirath/nba-match-predictor" }],
  },
  {
    id: "gitcheck", cover: "/cards/gitcheck.webp", caption: "Checks hackathon claims against GitHub history.",
    points: ["Compares Devpost claims with the actual code", "Checks that it was built during the hackathon"],
  },
  {
    id: "spatial-mapper", cover: "/cards/spatial.webp", caption: "Spins a sensor to scan rooms in 3D.",
    points: ["Scans a full 360° with a motorized sensor", "Rebuilds the room as 3D points in MATLAB"],
  },
  {
    id: "hiready", cover: "/cards/hiready.webp", caption: "An AI mock interviewer with live feedback.",
    points: ["Asks questions out loud and listens to your answers", "Picks up on stress through your webcam", "Gives you a feedback report at the end"],
  },
  {
    id: "fridgemind", cover: "/cards/stm.webp", caption: "Guesses when your groceries will run out.",
    points: ["Tracks groceries with a barcode scanner", "Runs on an STM32 with no operating system", "About 3 days off on average in simulated tests"],
  },
  {
    id: "pawgress", cover: "/cards/paw.webp", caption: "A habit tracker that plays like a game.",
    points: ["Your dog grows as you keep up your habits", "Gives personal advice using Cohere", "Made at DeltaHacks XI"],
    links: [{ label: "Devpost", url: "https://devpost.com/software/pawgress-t78w9h" }],
  },
  {
    id: "intellipark", cover: "/cards/park.webp", caption: "Finds open parking spots and guides you there.",
    points: ["Won first place at a UCMAS robotics competition", "Senses parked cars and controls the gate", "Became a business plan for DECA"],
    links: [{ label: "Business report", url: "/decareport.pdf" }],
  },
  {
    id: "programmable-logic-design", cover: "/cards/logic.webp", caption: "Digital logic labs, from breadboard to FPGA.", title: "Programmable Logic",
    points: ["Built logic gates on breadboards", "Wrote and simulated circuits in Verilog", "Ran them on an FPGA board"],
    links: [{ label: "Lab reports", url: "https://drive.google.com/drive/folders/1f5j9WMxIzEll9RHo5fb3HrEXittdcKEK?usp=drive_link" }],
  },
  {
    id: "terminal-snake", cover: "/cards/snake.webp", caption: "Snake in the terminal, written in C++.", title: "Terminal Snake",
    points: ["Snake, board and food are each their own class", "Manages its own memory"],
  },
  {
    id: "airport", cover: "/cards/air.webp", caption: "A luggage mover built with CAD and Python.", title: "Airport System",
    points: ["Reads a barcode to sort each bag", "A robot arm and custom ramp move the luggage", "Made with a team in 9 weeks"],
    links: [{ label: "Full write-up", url: "https://bhagirak.wixsite.com/portfolio1p13/portfolio" }],
  },
  {
    id: "clipcall", cover: "/cards/clip.webp", caption: "A cane attachment for hands-free phone calls.",
    points: ["Designed for a client with Usher syndrome", "Holds a phone with a MagSafe mount", "Simplified over several prototypes"],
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
    points: card.points,
    links: card.links ?? project.externalLinks ?? [],
  }];
});
