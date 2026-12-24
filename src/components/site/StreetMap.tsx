import { useEffect, useRef } from "react";
import { drawRoads, makeRoads, pointOn, seeded, type Road } from "@/lib/street-map";

/** Faint street map behind the page. `run` starts the draw-in animation. */
export const StreetMap = ({ run }: { run: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!run) return;
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const finished = document.createElement("canvas");
    const fctx = finished.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, roads: Road[] = [], baked = false, dim = 1, frame = 0;
    let cars: { road: Road; t: number; speed: number; alpha: number }[] = [];
    const started = performance.now();

    const build = () => {
      const random = seeded(11);
      const ratio = Math.min(devicePixelRatio, 2);
      W = innerWidth;
      H = innerHeight;
      for (const c of [canvas, finished]) {
        c.width = W * ratio;
        c.height = H * ratio;
      }
      canvas.style.height = `${H}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      fctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      roads = makeRoads(W, H, random);
      cars = Array.from({ length: Math.round((W * H) / 110000) + 3 }, () => ({
        road: roads[Math.floor(random() * roads.length)],
        t: random(),
        speed: (0.35 + random() * 0.5) * (random() < 0.5 ? -1 : 1),
        alpha: 0,
      }));
      baked = false;
    };

    const draw = (now: number) => {
      const seconds = still ? Infinity : (now - started) / 1000;
      const toBottom = document.documentElement.scrollHeight - innerHeight - scrollY;
      const openArea = scrollY < H * 0.5 || toBottom < 160;
      dim += ((openArea ? 1 : 0.42) - dim) * (still ? 1 : 0.06);
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = dim;
      if (seconds > 1.5 && !baked) {
        fctx.clearRect(0, 0, W, H);
        drawRoads(fctx, roads);
        baked = true;
      }
      if (baked) ctx.drawImage(finished, 0, 0, W, H);
      else drawRoads(ctx, roads, seconds);

      if (!still) {
        // short headlight streaks, kept away from the text
        const fade = Math.min(1, Math.max(0, seconds - 1));
        const open = Math.min(1, Math.max(0, (dim - 0.42) / 0.58));
        for (const car of cars) {
          car.t = (car.t + car.speed / 1300 + 1) % 1;
          const a = pointOn(car.road, car.t);
          const b = pointOn(car.road, car.t - Math.sign(car.speed) * 0.022);
          const outside = a[0] < W / 2 - 510 || a[0] > W / 2 + 510;
          const target = outside ? 1 : open * (a[0] < W * 0.5 || a[1] > H * 0.68 ? 0 : 1);
          car.alpha += (target - car.alpha) * 0.05;
          const light = ctx.createLinearGradient(...a, ...b);
          light.addColorStop(0, "#cfd6d8b0");
          light.addColorStop(1, "#cfd6d800");
          ctx.globalAlpha = dim * fade * car.alpha;
          ctx.strokeStyle = light;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(...a);
          ctx.lineTo(...b);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      frame = still ? 0 : requestAnimationFrame(draw);
    };

    // Phones change height when the address bar hides; only rebuild when the map would no longer fit.
    const onResize = () => {
      if (innerWidth === W && innerHeight <= H) return;
      build();
      if (still) draw(0);
    };

    build();
    if (still) draw(0);
    else frame = requestAnimationFrame(draw);
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
    };
  }, [run]);

  return <canvas ref={ref} className="site-map" aria-hidden="true" />;
};
