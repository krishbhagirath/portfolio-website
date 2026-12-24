import { useEffect, useRef, useState } from "react";
import { CARDS_SHOWN, projectCards } from "@/content/cards";

export const ProjectCards = () => {
  const [all, setAll] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = [...gridRef.current!.children];
    // Pictures light up the first time they are seen.
    const seen = new IntersectionObserver(
      (entries) =>
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          seen.unobserve(e.target);
          (e.target as HTMLElement).style.setProperty("--wait", `${i * 110}ms`);
          e.target.classList.add("is-seen");
        }),
      { threshold: 0.2 },
    );
    // Touch screens have no hover, so cards glow as they pass the middle of the screen.
    const middle = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-lit", e.isIntersecting)),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    const touch = matchMedia("(hover: none)").matches;
    cards.forEach((card) => {
      if (!card.classList.contains("is-seen")) seen.observe(card);
      if (touch) middle.observe(card);
    });
    return () => {
      seen.disconnect();
      middle.disconnect();
    };
  }, [all]);

  const shown = all ? projectCards : projectCards.slice(0, CARDS_SHOWN);

  return (
    <section className="wrap" id="projects">
      <h2>Things I’ve built</h2>
      <div className="cards" ref={gridRef}>
        {shown.map((card) => {
          const body = (
            <>
              <div className="card-pic">
                <img className="card-glow" src={card.cover} alt="" loading="lazy" />
                <img className="card-img" src={card.cover} alt="" loading="lazy" data-id={card.id} />
              </div>
              <h3>{card.title}{card.badge && <em>{card.badge}</em>}</h3>
              <p>{card.caption}</p>
            </>
          );
          return card.link ? (
            <a className="card" key={card.id} href={card.link} target="_blank" rel="noopener noreferrer">{body}</a>
          ) : (
            <div className="card" key={card.id}>{body}</div>
          );
        })}
      </div>
      <button type="button" className="show-all" aria-expanded={all} onClick={() => setAll(!all)}>
        {all ? "Show fewer" : `Show ${projectCards.length - CARDS_SHOWN} more`}
      </button>
    </section>
  );
};
