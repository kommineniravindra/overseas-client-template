import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import CameraController from "./CameraController";
import SceneManager from "./SceneManager";
import { PROCESS_STAGES } from "./sceneData";

const ProcessScene = ({ progressRef, isMobile }) => {
  return (
    <Canvas
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.25] : [1, 2]}
      camera={{ position: PROCESS_STAGES[0].camPos, fov: isMobile ? 54 : 45, near: 0.1, far: 140 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#061836"]} />
      <fog attach="fog" args={["#061836", 26, 68]} />

      {/* Natural architectural lighting + cinematic rim accents */}
      <hemisphereLight args={["#dbeafe", "#1e293b", 0.72]} />
      <directionalLight
        position={[10, 14, 12]}
        intensity={1.5}
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
      />
      <directionalLight position={[-10, 6, -8]} intensity={0.45} color="#93c5fd" />
      <Stars
        radius={80}
        depth={45}
        count={isMobile ? 400 : 1200}
        factor={2.4}
        saturation={0.2}
        fade
        speed={0.4}
      />

      <Suspense fallback={null}>
        <Environment preset="city" environmentIntensity={0.42} />
        <CameraController progressRef={progressRef} />
        <SceneManager progressRef={progressRef} />
      </Suspense>
    </Canvas>
  );
};

export default ProcessScene;
