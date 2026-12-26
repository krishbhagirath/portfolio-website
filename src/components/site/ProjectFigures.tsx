import type { ReactNode } from "react";

interface Bar {
  label: string;
  value: number;
  /** A reference to compare against, drawn in grey. */
  baseline?: boolean;
}

const Figure = ({ caption, children }: { caption: string; children: ReactNode }) => (
  <figure className="figure">
    <figcaption>{caption}</figcaption>
    {children}
  </figure>
);

/** A horizontal bar chart. `max` is the value a full-width bar stands for. */
const Bars = ({ bars, max, format }: { bars: Bar[]; max: number; format: (value: number) => string }) => (
  <dl className="bars">
    {bars.map(({ label, value, baseline }) => (
      <div key={label} data-baseline={baseline}>
        <dt>{label}</dt>
        <dd><i style={{ width: `${(value / max) * 100}%` }} /><span>{format(value)}</span></dd>
      </div>
    ))}
  </dl>
);

/** Steps that lead into each other, one line per stage. */
const Flow = ({ stages }: { stages: { name: string; steps: string[] }[] }) => (
  <div className="flow">
    {stages.map(({ name, steps }) => (
      <div key={name}>
        <b>{name}</b>
        <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      </div>
    ))}
  </div>
);

const figures: Record<string, ReactNode> = {
  // Table II of the CUCAI paper. Chance is the share of visits that needed a scan: 14,151 of 127,527.
  valid: (
    <>
      <Figure caption="Finding the patients who need a scan (PR-AUC, higher is better)">
        <Bars
          max={0.6}
          format={(value) => value.toFixed(2)}
          bars={[
            { label: "Ensemble", value: 0.568 },
            { label: "LightGBM", value: 0.567 },
            { label: "XGBoost", value: 0.559 },
            { label: "MLP", value: 0.552 },
            { label: "Random Forest", value: 0.524 },
            { label: "Chance", value: 0.111, baseline: true },
          ]}
        />
      </Figure>
      <Figure caption="How it avoids learning from the scan itself">
        <Flow
          stages={[
            { name: "Label past visits", steps: ["Radiology report", "ClinicalBERT", "Scan needed or not"] },
            { name: "Predict at triage", steps: ["Triage note and vitals", "ClinicalBERT and PCA, 768 to 20", "Ensemble"] },
          ]}
        />
      </Figure>
    </>
  ),
  // Table I of the CUCAI paper (OpenFake subset). The frozen ViT figure is from its conclusion.
  deepfakedetector: (
    <>
      <Figure caption="Accuracy of each branch on OpenFake, against a ViT without fine-tuning">
        <Bars
          max={100}
          format={(value) => `${value.toFixed(1)}%`}
          bars={[
            { label: "EfficientNet-B0", value: 87.9 },
            { label: "ViT-Base", value: 85.7 },
            { label: "DeiT", value: 85.6 },
            { label: "Gradient CNN", value: 82.0 },
            { label: "Frozen ViT", value: 72.7, baseline: true },
          ]}
        />
      </Figure>
      <Figure caption="What the gradient branch sees in an AI-generated image">
        <div className="panels">
          {[["rgb", "Input"], ["gradient", "Edge strength"], ["coherence", "Edge coherence"]].map(([file, label]) => (
            <div key={file}>
              <img src={`/figures/dfd-${file}.webp`} alt="" width="320" height="320" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </Figure>
    </>
  ),
};

/** The plots in a project's pop-up. Shows nothing for projects without any. */
export const ProjectFigures = ({ id }: { id: string }) => <>{figures[id]}</>;
