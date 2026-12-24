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
  const tipRef = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createDesk>>();
  const [seated, setSeated] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let timer = 0;
    try {
      scene.current = createDesk({
        root: rootRef.current!,
        stage: stageRef.current!,
        tip: tipRef.current!,
        onSeated: setSeated,
        onLogin: () => {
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
        <button type="button" onClick={onEnter}>Skip to website</button>
      </div>
      <button type="button" className="desk-sit" data-seated={seated} onClick={() => scene.current?.toggleSeat()}>
        {seated ? "Step back" : "Sit down"}
      </button>
      <div className="desk-tip" ref={tipRef} role="status" />
    </div>
  );
};

export default Desk;
