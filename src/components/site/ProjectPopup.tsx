import { useLayoutEffect, useRef } from "react";
import type { projectCards } from "@/content/cards";
import { ProjectFigures } from "./ProjectFigures";

interface ProjectPopupProps {
  card: (typeof projectCards)[number];
  onClose: () => void;
}

/** Turns "**text**" into bold text. */
const withBold = (text: string) => text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

/** A small window with the details of one project. Closes with the X, Esc, or a click outside it. */
export const ProjectPopup = ({ card, onClose }: ProjectPopupProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  // A layout effect, so close() runs while the window is still on the page and can hand focus back to the card.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="popup"
      aria-labelledby="popup-title"
      onCancel={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="popup-close" aria-label="Close" onClick={onClose}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
      </button>
      <div className="popup-body">
        <img src={card.cover} alt="" data-id={card.id} />
        <div className="popup-text">
          <h3 id="popup-title">{card.title}{card.badge && <em>{card.badge}</em>}</h3>
          <p>{card.about}</p>
          <ul>{card.points.map((point) => <li key={point}>{withBold(point)}</li>)}</ul>
          <ProjectFigures id={card.id} />
          <p className="popup-tools">Made with {card.tools}</p>
          {card.links.length > 0 && (
            <div className="links">
              {card.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};
