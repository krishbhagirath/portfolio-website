import { Component, type ReactNode } from "react";
import "./desk.css";

/** Shown while the 3D scene downloads, so nobody is stuck waiting. */
export const DeskLoading = ({ onSkip }: { onSkip: () => void }) => (
  <div className="desk">
    <div className="desk-bar">
      <b>Krish Bhagirath</b>
      <button type="button" onClick={onSkip}>Skip to website</button>
    </div>
  </div>
);

/** If the scene can't download or run, go straight to the website. */
export class DeskBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
