import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PROCESS_STAGES } from "./sceneData";

/**
 * One continuous cinematic camera journey driven smoothly by GSAP ScrollTrigger progress (0 -> 1).
 * Uses damped interpolation between adjacent stage keyframes with zero sudden jumps.
 */
const CameraController = ({ progressRef }) => {
  const targetPos = useRef(new THREE.Vector3(...PROCESS_STAGES[0].camPos));
  const targetLook = useRef(new THREE.Vector3(...PROCESS_STAGES[0].camLook));
  const currentLook = useRef(new THREE.Vector3(...PROCESS_STAGES[0].camLook));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = Math.max(0, Math.min(1, progressRef.current ?? 0));
    const totalSegs = PROCESS_STAGES.length - 1;
    const scaled = p * totalSegs;
    const i0 = Math.min(totalSegs - 1, Math.floor(scaled));
    const i1 = i0 + 1;
    const localT = scaled - i0;
    // Smoothstep easing between rooms so camera glides gracefully
    const eased = localT * localT * (3 - 2 * localT);

    const a = PROCESS_STAGES[i0];
    const b = PROCESS_STAGES[i1];

    const tx = THREE.MathUtils.lerp(a.camPos[0], b.camPos[0], eased);
    const ty = THREE.MathUtils.lerp(a.camPos[1], b.camPos[1], eased);
    const tz = THREE.MathUtils.lerp(a.camPos[2], b.camPos[2], eased);

    const lx = THREE.MathUtils.lerp(a.camLook[0], b.camLook[0], eased);
    const ly = THREE.MathUtils.lerp(a.camLook[1], b.camLook[1], eased);
    const lz = THREE.MathUtils.lerp(a.camLook[2], b.camLook[2], eased);

    // Subtle organic handheld drift
    const t = state.clock.elapsedTime;
    targetPos.current.set(tx + Math.sin(t * 0.4) * 0.14, ty + Math.cos(t * 0.35) * 0.07, tz);
    targetLook.current.set(lx, ly, lz);

    const cam = state.camera;
    cam.position.lerp(targetPos.current, 1 - Math.exp(-5.5 * dt));
    currentLook.current.lerp(targetLook.current, 1 - Math.exp(-6.0 * dt));
    cam.lookAt(currentLook.current);
  });

  return null;
};

export default CameraController;
