import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { GLOBE_DESTINATIONS } from "../processData";

function latLonToVec3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/**
 * Generates a crisp stylized Earth equirectangular texture on an offscreen canvas
 * with zero external image dependencies.
 */
function createEarthTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Ocean gradient
  const ocean = ctx.createLinearGradient(0, 0, 0, h);
  ocean.addColorStop(0, "#0b2a5c");
  ocean.addColorStop(0.5, "#0d47a1");
  ocean.addColorStop(1, "#07224d");
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, w, h);

  // Subtle lat/lon grid lines
  ctx.strokeStyle = "rgba(147, 197, 253, 0.14)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= w; x += w / 12) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += h / 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Convert lon/lat to canvas coords
  const px = (lon) => ((lon + 180) / 360) * w;
  const py = (lat) => ((90 - lat) / 180) * h;

  const drawPoly = (pts, fill, stroke = "rgba(255,255,255,0.22)") => {
    ctx.beginPath();
    pts.forEach(([lon, lat], i) => {
      if (i === 0) ctx.moveTo(px(lon), py(lat));
      else ctx.lineTo(px(lon), py(lat));
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };

  // North America
  drawPoly(
    [
      [-168, 65], [-130, 70], [-85, 68], [-55, 50], [-74, 41],
      [-80, 26], [-96, 20], [-84, 10], [-105, 20], [-124, 42], [-145, 60],
    ],
    "#2e7d6f"
  );
  // South America
  drawPoly(
    [[-80, 10], [-52, 5], [-36, -8], [-42, -24], [-60, -40], [-70, -54], [-78, -18]],
    "#25685f"
  );
  // Europe
  drawPoly(
    [[-10, 36], [5, 44], [25, 42], [40, 56], [28, 70], [8, 68], [-8, 52]],
    "#3a9380"
  );
  // UK & Ireland highlight
  drawPoly([[-6, 50], [2, 50], [2, 58], [-6, 58]], "#818cf8", "#ffffff");
  drawPoly([[-11, 51], [-6, 51], [-6, 55], [-11, 55]], "#22c55e", "#ffffff");
  // Germany highlight
  drawPoly([[6, 47], [15, 47], [15, 55], [6, 55]], "#f59e0b", "#ffffff");
  // Africa
  drawPoly(
    [[-16, 16], [10, 34], [34, 32], [50, 10], [40, -16], [22, -34], [10, -10], [-6, 6]],
    "#24625a"
  );
  // Asia
  drawPoly(
    [
      [30, 42], [60, 70], [120, 72], [170, 62], [142, 42],
      [122, 24], [102, 10], [88, 22], [62, 26], [38, 32],
    ],
    "#2d7a6d"
  );
  // India highlight (glowing orange)
  drawPoly(
    [[68, 24], [78, 34], [89, 26], [85, 16], [77, 8], [72, 16]],
    "#f46d0a",
    "#fde047"
  );
  // Australia highlight (teal)
  drawPoly(
    [[114, -22], [134, -12], [152, -26], [148, -38], [130, -34], [116, -32]],
    "#14b8a6",
    "#ffffff"
  );

  // Subtle highlight glow over USA & Canada
  ctx.fillStyle = "rgba(59, 130, 246, 0.45)";
  ctx.beginPath();
  ctx.ellipse(px(-98), py(39), 42, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(239, 68, 68, 0.38)";
  ctx.beginPath();
  ctx.ellipse(px(-96), py(56), 54, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const GlobeModel = ({
  radius = 2.0,
  position = [0, 0, 0],
  showLabels = true,
  showArcs = true,
  activeFlightTarget = "usa",
  autoRotate = true,
}) => {
  const globeRef = useRef();
  const flyerRef = useRef();

  const texture = useMemo(() => createEarthTexture(), []);

  const originVec = useMemo(() => {
    const ind = GLOBE_DESTINATIONS[0];
    return latLonToVec3(ind.lat, ind.lon, radius + 0.02);
  }, [radius]);

  const arcs = useMemo(() => {
    return GLOBE_DESTINATIONS.slice(1).map((dest) => {
      const end = latLonToVec3(dest.lat, dest.lon, radius + 0.02);
      const mid = originVec.clone().add(end).multiplyScalar(0.5);
      const dist = originVec.distanceTo(end);
      mid.normalize().multiplyScalar(radius + Math.min(1.15, dist * 0.34));
      const curve = new THREE.QuadraticBezierCurve3(originVec, mid, end);
      const geom = new THREE.TubeGeometry(curve, 44, dest.id === activeFlightTarget ? 0.024 : 0.014, 8, false);
      return { ...dest, end, curve, geom };
    });
  }, [originVec, radius, activeFlightTarget]);

  const activeArc = arcs.find((a) => a.id === activeFlightTarget) || arcs[0];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (globeRef.current && autoRotate) {
      globeRef.current.rotation.y += delta * 0.16;
    }
    if (flyerRef.current && activeArc && showArcs) {
      const u = (t * 0.22) % 1;
      const pt = activeArc.curve.getPointAt(u);
      const nextPt = activeArc.curve.getPointAt(Math.min(1, u + 0.02));
      flyerRef.current.position.copy(pt);
      flyerRef.current.lookAt(nextPt);
    }
  });

  return (
    <group position={position}>
      {/* Atmosphere outer glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.12, 32, 32]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <group ref={globeRef} rotation={[0.25, -1.6, 0]}>
        {/* Main Earth Sphere */}
        <mesh receiveShadow castShadow>
          <sphereGeometry args={[radius, 48, 48]} />
          <meshStandardMaterial map={texture} roughness={0.55} metalness={0.12} />
        </mesh>

        {/* Origin pin: India */}
        <mesh position={originVec}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#f46d0a" emissive="#fb923c" emissiveIntensity={1.6} />
        </mesh>
        {showLabels && (
          <Html position={originVec.clone().multiplyScalar(1.13)} center distanceFactor={8}>
            <span className="p3d-globe-tag is-india">INDIA</span>
          </Html>
        )}

        {/* Destination pins & glowing curved flight routes */}
        {arcs.map((arc) => (
          <group key={arc.id}>
            <mesh position={arc.end}>
              <sphereGeometry args={[0.06, 14, 14]} />
              <meshStandardMaterial
                color={arc.color}
                emissive={arc.color}
                emissiveIntensity={1.2}
              />
            </mesh>
            {showArcs && (
              <mesh geometry={arc.geom}>
                <meshBasicMaterial
                  color={arc.color}
                  transparent
                  opacity={arc.id === activeFlightTarget ? 0.95 : 0.45}
                />
              </mesh>
            )}
            {showLabels && (
              <Html position={arc.end.clone().multiplyScalar(1.14)} center distanceFactor={8.5}>
                <span className="p3d-globe-tag" style={{ borderColor: arc.color }}>
                  {arc.name}
                </span>
              </Html>
            )}
          </group>
        ))}

        {/* Animated Mini Jet flying along India -> active destination arc */}
        {showArcs && (
          <group ref={flyerRef}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.055, 0.2, 8]} />
              <meshStandardMaterial color="#ffffff" emissive="#fde047" emissiveIntensity={1.2} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <boxGeometry args={[0.22, 0.015, 0.05]} />
              <meshStandardMaterial color="#f46d0a" />
            </mesh>
          </group>
        )}
      </group>
    </group>
  );
};

export default GlobeModel;
