import { PlaneTakeoff } from "lucide-react";
import { PROCESS_STAGES } from "./sceneData";

const ProcessProgress = ({ activeIndex, scrollProgress, onJump }) => {
  const stage = PROCESS_STAGES[activeIndex] || PROCESS_STAGES[0];
  const pct = Math.max(0, Math.min(100, scrollProgress * 100));

  return (
    <div className="p3x-progress-hud" role="region" aria-label="Process journey progress">
      <div className="p3x-progress-meta">
        <span className="p3x-prog-badge">
          <span className="p3x-prog-dot" style={{ background: stage.color }} />
          <strong>
            {stage.num} / {PROCESS_STAGES.length}
          </strong>
          <span className="p3x-prog-sep">•</span>
          <span>{stage.shortLabel}</span>
        </span>
        <span className="p3x-prog-pct">{Math.round(pct)}%</span>
      </div>

      <div className="p3x-prog-track">
        <div
          className="p3x-prog-fill"
          style={{ width: `${Math.max(2, pct)}%` }}
        />
        <span
          className="p3x-prog-plane"
          style={{ left: `${Math.max(2, Math.min(98, pct))}%` }}
          aria-hidden="true"
        >
          <PlaneTakeoff size={13} strokeWidth={2.4} />
        </span>
      </div>

      <div className="p3x-prog-dots">
        {PROCESS_STAGES.map((s, idx) => (
          <button
            key={s.key}
            type="button"
            className={`p3x-prog-step ${idx === activeIndex ? "is-active" : ""} ${
              idx < activeIndex ? "is-done" : ""
            }`}
            onClick={() => onJump(idx)}
            title={`Scene ${s.num}: ${s.title}`}
            aria-label={`Jump to Scene ${s.num}: ${s.shortLabel}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProcessProgress;
