export type Point = [number, number];
export interface Road {
  points: Point[];
  main: boolean;
  delay: number;
}

/** Small repeatable random generator, so the map looks the same on every visit. */
export const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const STEPS = 60;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function makeRoads(w: number, h: number, random: () => number): Road[] {
  const roads: Road[] = [];
  const bend = (x: number, y: number): Point => [
    x + Math.sin(y / 190) * 24 + Math.sin(x / 260) * 18,
    y + Math.sin(x / 240) * 28 + x * 0.05 - 40,
  ];
  const add = (at: (t: number) => Point, main: boolean) =>
    roads.push({ points: Array.from({ length: STEPS + 1 }, (_, i) => at(i / STEPS)), main, delay: random() * 0.5 });

  for (let x = -60; x < w + 80; x += 64 + random() * 44) {
    const x0 = x;
    add((t) => bend(x0, -70 + t * (h + 150)), random() < 0.2);
  }
  for (let y = -60; y < h + 80; y += 56 + random() * 40) {
    const y0 = y;
    add((t) => bend(-60 + t * (w + 140), y0), random() < 0.22);
  }
  add((t) => [-60 + t * (w + 140), h * 0.98 - t * w * 0.46 + Math.sin(t * 11) * 20], true);
  return roads;
}

/** Draws the roads. `seconds` runs the draw-in animation; leave it out for the finished map. */
export function drawRoads(ctx: CanvasRenderingContext2D, roads: Road[], seconds = Infinity) {
  ctx.lineCap = "round";
  for (const road of roads) {
    const n = clamp((seconds - road.delay) / 0.9, 0, 1) * STEPS;
    if (n <= 0) continue;
    ctx.beginPath();
    for (let i = 0; i <= n; i++) ctx.lineTo(...road.points[i]);
    ctx.strokeStyle = road.main ? "#282b2c" : "#17191a";
    ctx.lineWidth = road.main ? 4 : 1.6;
    ctx.stroke();
  }
}

/** Position along a road, t from 0 to 1. */
export function pointOn(road: Road, t: number): Point {
  const f = clamp(t, 0, 0.9999) * STEPS;
  const i = Math.floor(f);
  const a = road.points[i];
  const b = road.points[i + 1];
  return [a[0] + (b[0] - a[0]) * (f - i), a[1] + (b[1] - a[1]) * (f - i)];
}
