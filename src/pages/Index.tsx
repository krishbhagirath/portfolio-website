import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { ProjectCards } from "@/components/site/ProjectCards";
import { StreetMap } from "@/components/site/StreetMap";
import { Timeline } from "@/components/site/Timeline";
import { DeskBoundary, DeskLoading } from "@/components/desk/DeskFallback";
import { contact } from "@/content/contact";
import { hero } from "@/content/hero";
import { reportVisit } from "@/lib/visit";
import "@/components/site/site.css";

const Desk = lazy(() => import("@/components/desk/Desk"));

const ENTERED = "entered-site";
const remembered = () => {
  try {
    return sessionStorage.getItem(ENTERED) === "1";
  } catch {
    return false;
  }
};

const Index = () => {
  // The desk greets first-time visitors. Links to a section, like /#projects, go straight to the site.
  const [desk, setDesk] = useState(() => !location.hash && !remembered());
  // True once the desk starts to fade, so the map draws in underneath it.
  const [revealed, setRevealed] = useState(!desk);

  const reveal = useCallback(() => setRevealed(true), []);
  const enter = useCallback(() => {
    try {
      sessionStorage.setItem(ENTERED, "1");
    } catch {
      /* private browsing: the desk just shows again next time */
    }
    setRevealed(true);
    setDesk(false);
  }, []);

  // A refresh stays at the desk until the visitor goes in again.
  const backToDesk = () => {
    try {
      sessionStorage.removeItem(ENTERED);
    } catch {
      /* nothing was remembered */
    }
    history.replaceState(history.state, "", location.pathname);
    scrollTo({ top: 0, behavior: "instant" });
    setRevealed(false);
    setDesk(true);
  };

  useEffect(reportVisit, []);

  useEffect(() => {
    document.documentElement.classList.add("site-dark");
    return () => document.documentElement.classList.remove("site-dark");
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = desk ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [desk]);

  return (
    <>
      {/* "inert" keeps the keyboard and screen readers out of the page while the desk covers it */}
      <div className="site" id="home" ref={(el) => { el?.toggleAttribute("inert", desk); }}>
        <StreetMap run={revealed} />
        <header className="wrap hero">
          <nav aria-label="Main">
            <a href="#home">{hero.firstName} <span>{hero.lastName}</span></a>
            <a href="#timeline">Timeline</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <button type="button" className="open-desk" onClick={backToDesk}>My desk</button>
          </nav>
          <div className="hello">
            <h1>Hi, I’m<br />{hero.firstName}.</h1>
            <img src="/krish.webp" alt={`${hero.firstName} ${hero.lastName}`} width={560} height={560} />
            <p>Computer engineering at McMaster. I build simulators, models and small gadgets.</p>
            <div className="links">
              <a href={hero.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </header>
        <main>
          <Timeline />
          <ProjectCards />
        </main>
        <footer className="wrap" id="contact">
          <h2>Let’s make something</h2>
          <p>Got an idea, a project or an opening? Send me a message.</p>
          <div className="links">
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <button type="button" className="to-desk" onClick={backToDesk}>Back to my desk</button>
          <p className="privacy">I get an email when a visit comes from a company’s network. It never says who you are, and I don’t save IP addresses.</p>
        </footer>
      </div>
      {desk && (
        <DeskBoundary onFail={enter}>
          <Suspense fallback={<DeskLoading onSkip={enter} />}>
            <Desk onReveal={reveal} onEnter={enter} />
          </Suspense>
        </DeskBoundary>
      )}
    </>
  );
};

export default Index;
