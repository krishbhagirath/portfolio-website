import { projects } from "./projects";

/** Short caption and small cover image for each project card, in display order. Titles and badges come from projects.ts. */
const cards: { id: string; cover: string; caption: string; title?: string; link?: string | null }[] = [
  { id: "partnerup", cover: "/cards/partnerup.webp", caption: "Matches McMaster students with lab partners using their Mosaic schedule." },
  { id: "valid", cover: "/cards/valid.webp", caption: "Predicts whether an ER patient needs a CT scan." },
  { id: "neuracore", cover: "/neuracore.svg", caption: "A neural network accelerator chip design with its own compiler." },
  { id: "resumax", cover: "/resumax.svg", caption: "Tailors a one-page resume to any job post in about 17 seconds." },
  { id: "deepfakedetector", cover: "/cards/dfd.webp", caption: "Spots AI-generated images." },
  { id: "cradlewatch", cover: "/cards/cradle.webp", caption: "A baby monitor that notices distress and alerts parents.", link: "https://github.com/krishbhagirath/baby-monitoring-MED-T" },
  { id: "nbamatchpredictor", cover: "/cards/courtml.webp", caption: "Predicts NBA games every day.", link: "https://courtml.vercel.app/" },
  { id: "gitcheck", cover: "/cards/gitcheck.webp", caption: "Checks hackathon claims against GitHub history." },
  { id: "spatial-mapper", cover: "/cards/spatial.webp", caption: "Spins a sensor to scan rooms in 3D." },
  { id: "hiready", cover: "/cards/hiready.webp", caption: "An AI mock interviewer with live feedback." },
  { id: "fridgemind", cover: "/cards/stm.webp", caption: "Guesses when your groceries will run out." },
  { id: "pawgress", cover: "/cards/paw.webp", caption: "A habit tracker that plays like a game.", link: "https://devpost.com/software/pawgress-t78w9h" },
  { id: "intellipark", cover: "/cards/park.webp", caption: "Finds open parking spots and guides you there." },
  { id: "programmable-logic-design", cover: "/cards/logic.webp", caption: "Digital logic labs, from breadboard to FPGA.", title: "Programmable Logic" },
  { id: "terminal-snake", cover: "/cards/snake.webp", caption: "Snake in the terminal, written in C++.", title: "Terminal Snake" },
  { id: "airport", cover: "/cards/air.webp", caption: "A luggage mover built with CAD and Python.", title: "Airport System" },
  { id: "clipcall", cover: "/cards/clip.webp", caption: "A cane attachment for hands-free phone calls." },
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
    link: card.link ?? project.externalLinks?.[0]?.url,
  }];
});
