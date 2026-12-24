import { education, volunteerExperience, workExperience, type ExperienceItem } from "./experience";

/** One-line summary, small logo and optional shorter labels per organization. Bullet points and dates come from experience.ts. */
const extras: Record<string, { logo: string; line: string; name?: string; role?: string }> = {
  "McMaster Exoskeleton": { logo: "macexo", line: "Leg-torque predictions in 2.3 ms on ONNX, 3.9× faster than PyTorch" },
  "MobilitiQ": { logo: "mobilitiq", line: "Made an Austin ride-hailing simulation run 19× faster" },
  "McMaster Aerial & Drone Robotics Club": { logo: "drone", line: "Teaching drones to spot circles in real time", name: "McMaster Drone Club" },
  "McMaster Artificial Intelligence Society": { logo: "macai", line: "Fine-tuning vision transformers to catch deepfakes", name: "McMaster AI Society" },
  "Novologic": { logo: "novologic", line: "Cut dashboard p95 response time from 480 to 210 ms" },
  "McMaster Robosub": { logo: "robosub", line: "Computer vision research for underwater robots", name: "McMaster RoboSub" },
  "McMaster MedT": { logo: "medt", line: "Helped build CradleWatch and VALID" },
  "Self-Employed": { logo: "book", line: "Math, physics and computer science", name: "Tutoring" },
  "FIRST Robotics - Sabre Bytes Team 772": { logo: "first", line: "Led a programming team of 10", name: "FIRST Robotics 772" },
  "McMaster Indian Association": { logo: "mia", line: "Cultural events on campus" },
  "UCMAS Teaching Assistant": { logo: "ucmas", line: "Taught Arduino, circuits and C", name: "UCMAS" },
  "DECA President": { logo: "deca", line: "Led a 30-member chapter", name: "DECA" },
  "McMaster University": { logo: "mcmaster", line: "First-year Dean’s Honour List", role: "B.Eng, Computer Engineering" },
  "Sandwich Secondary School": { logo: "sandwich", line: "98%+ average, varsity soccer captain", role: "High school diploma" },
};

const MONTHS = "JanFebMarAprMayJunJulAugSepOctNovDec";
const startOf = (item: ExperienceItem) => {
  const m = item.period.match(/([A-Z][a-z]{2})\w* (\d{4})/);
  return m ? Number(m[2]) * 12 + MONTHS.indexOf(m[1]) / 3 : 0;
};

const toRows = (items: ExperienceItem[]) =>
  [...items].sort((a, b) => startOf(b) - startOf(a)).map((item) => {
    const extra = extras[item.organization];
    return {
      name: extra?.name ?? item.organization,
      role: extra?.role ?? item.title,
      line: extra?.line ?? "",
      logo: extra ? `/logos/${extra.logo}.webp` : item.logo,
      dates: item.period.replace(" - Present", " to now").replace(" - ", " to ").replace("August", "Aug"),
      points: item.responsibilities.map((r) => r.trim().replace(/^- /, "")),
    };
  });

export const timeline = [
  { label: "Work", rows: toRows(workExperience) },
  { label: "Volunteer", rows: toRows(volunteerExperience) },
  { label: "Education", rows: toRows(education) },
];
