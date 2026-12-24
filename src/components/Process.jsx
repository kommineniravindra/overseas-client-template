import { lazy, Suspense } from "react";
import { PlaneTakeoff } from "lucide-react";

const ProcessExperience = lazy(() => import("./Process3D/ProcessExperience"));

const FallbackLoader = () => (
  <div
    style={{
      minHeight: "82vh",
      marginTop: "100px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "14px",
      background: "#061836",
      color: "#ffffff",
      fontFamily: "Poppins, sans-serif",
    }}
  >
    <PlaneTakeoff size={34} color="#f46d0a" />
    <p style={{ margin: 0, fontSize: "15px", opacity: 0.9 }}>
      Loading 3D Overseas Journey...
    </p>
  </div>
);

export default function Process() {
  return (
    <Suspense fallback={<FallbackLoader />}>
      <ProcessExperience />
    </Suspense>
  );
}
