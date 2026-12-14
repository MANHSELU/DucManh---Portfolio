import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useRoomStore } from "../store/useRoomStore.js";
import CameraRig from "./CameraRig.jsx";
import Lights from "./Lights.jsx";
import Atmosphere from "./Atmosphere.jsx";
import { PLANETS } from "./layout.js";
import Orbits from "./galaxy/Orbits.jsx";
import Planet from "./galaxy/Planet.jsx";
import Space from "./galaxy/Space.jsx";
import Star from "./galaxy/Star.jsx";

export default function Experience() {
  const hovered = useRoomStore((state) => state.hovered);
  const focus = useRoomStore((state) => state.focus);
  const panel = useRoomStore((state) => state.panel);

  useEffect(() => {
    document.body.style.cursor = hovered && !focus ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered, focus]);

  return (
    <Canvas
      dpr={[1, 1.5]}
      // Nothing behind an open project needs redrawing.
      frameloop={panel ? "never" : "always"}
      camera={{ fov: 34, near: 0.1, far: 120, position: [2, 9, 16] }}
      onPointerMissed={() => useRoomStore.getState().setHovered(null)}
    >
      <color attach="background" args={["#0e0f10"]} />
      <Lights />
      <Space />
      <Orbits />
      <Suspense fallback={null}>
        <Star />
        {Object.keys(PLANETS).map((id) => (
          <Planet key={id} id={id} />
        ))}
      </Suspense>
      <CameraRig />
      <Atmosphere />
    </Canvas>
  );
}
