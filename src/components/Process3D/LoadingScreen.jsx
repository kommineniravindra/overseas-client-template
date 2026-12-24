import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { PlaneTakeoff } from "lucide-react";

const LoadingScreen = () => {
  const { progress, active } = useProgress();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!active || progress >= 99) {
        setVisible(false);
      }
    }, 650);
    return () => clearTimeout(timer);
  }, [active, progress]);

  if (!visible) return null;

  const pct = Math.min(100, Math.round(progress || 100));

  return (
    <div className="p3e-loader" aria-live="polite">
      <div className="p3e-loader-inner">
        <span className="p3e-loader-icon" aria-hidden="true">
          <PlaneTakeoff size={28} strokeWidth={2.2} />
        </span>
        <h2>Preparing Your 3D Overseas Journey</h2>
        <div className="p3e-loader-bar">
          <div className="p3e-loader-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="p3e-loader-pct">{pct}%</span>
      </div>
    </div>
  );
};

export default LoadingScreen;
