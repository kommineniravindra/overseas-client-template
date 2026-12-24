import { Component, Suspense, useEffect, useState } from "react";
import { useGLTF } from "@react-three/drei";

/**
 * Checks whether an optional GLB file exists in public/models/.
 * If present, loads it with useGLTF (Draco-ready). Otherwise renders
 * the architectural procedural 3D fallback seamlessly with zero 404 console errors.
 */
class GlbErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

const LoadedGlb = ({ url, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene.clone()} position={position} rotation={rotation} scale={scale} />;
};

const modelExistsCache = new Map();

const ModelAsset = ({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  fallback = null,
}) => {
  const [exists, setExists] = useState(modelExistsCache.get(url) ?? false);

  useEffect(() => {
    if (!url || modelExistsCache.has(url)) return undefined;
    let active = true;
    fetch(url, { method: "HEAD" })
      .then((res) => {
        const ok = res.ok && (res.headers.get("content-type") || "").includes("gltf");
        modelExistsCache.set(url, ok);
        if (active) setExists(ok);
      })
      .catch(() => {
        modelExistsCache.set(url, false);
      });
    return () => {
      active = false;
    };
  }, [url]);

  if (!exists) return fallback;

  return (
    <GlbErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedGlb url={url} position={position} rotation={rotation} scale={scale} />
      </Suspense>
    </GlbErrorBoundary>
  );
};

export default ModelAsset;
