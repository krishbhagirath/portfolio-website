import { useEffect, useRef, useState } from "react";
import { createDesk } from "@/lib/desk-scene";
import "./desk.css";

interface DeskProps {
  /** The desk has started to fade: the site underneath can start its own animation. */
  onReveal: () => void;
  /** The desk is done and can be removed. */
  onEnter: () => void;
}

const Desk = ({ onReveal, onEnter }: DeskProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createDesk>>();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let timer = 0;
    try {
      scene.current = createDesk({
        root: rootRef.current!,
        stage: stageRef.current!,
        onArrive: () => {
          setLeaving(true);
          onReveal();
          timer = window.setTimeout(onEnter, 700);
        },
      });
    } catch (error) {
      console.warn("3D desk unavailable, showing the website instead.", error);
      onEnter();
    }
    return () => {
      clearTimeout(timer);
      scene.current?.dispose();
    };
  }, [onEnter, onReveal]);

  return (
    <div className="desk" data-leaving={leaving} ref={rootRef}>
      <div className="desk-stage" ref={stageRef} />
      <div className="desk-bar">
        <b>Krish Bhagirath</b>
      </div>
      <button type="button" className="desk-go" onClick={() => scene.current?.enter()}>View my work</button>
    </div>
  );
};

export default Desk;
