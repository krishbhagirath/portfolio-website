import { useEffect, useRef, useState } from "react";
import { timeline } from "@/content/timeline";

export const Timeline = () => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState<string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  // Logos go from grey to colour, one after another, as they scroll into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          observer.unobserve(e.target);
          (e.target as HTMLElement).style.setProperty("--wait", `${i * 130}ms`);
          e.target.classList.add("is-on");
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    listRef.current!.querySelectorAll(".job").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tab]);

  const toggle = (name: string) =>
    setOpen((now) => (now.includes(name) ? now.filter((n) => n !== name) : [...now, name]));

  return (
    <section className="wrap" id="timeline">
      <div className="timeline-head">
        <h2>How I got here</h2>
        <div className="tabs">
          {timeline.map((group, i) => (
            <button key={group.label} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>
              {group.label}
            </button>
          ))}
        </div>
      </div>
      <div className="jobs" key={tab} ref={listRef}>
        {timeline[tab].rows.map((row, i) => {
          const isOpen = open.includes(row.name);
          return (
            <div className="job" key={row.name} data-open={isOpen}>
              <button type="button" className="job-top" aria-expanded={isOpen} aria-controls={`job-${tab}-${i}`} onClick={() => toggle(row.name)}>
                <img src={row.logo} alt="" width={42} height={42} />
                <span className="job-who"><b>{row.name}</b><span>{row.role}</span></span>
                <span className="job-line">{row.line}</span>
                <span className="job-dates">{row.dates}</span>
              </button>
              <div className="job-more" id={`job-${tab}-${i}`}>
                <ul>{row.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
