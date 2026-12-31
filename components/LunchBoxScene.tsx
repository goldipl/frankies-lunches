"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { HALF_D, SLEEVE_HALF, lidProfile, sleeve, sweep, trayProfile } from "@/lib/boxGeometry";
import { drawSleeve } from "@/lib/sleeveArt";
import { LunchBoxFood } from "./LunchBoxFood";

type Props = { open: boolean; onToggle: () => void };

const REST = { x: 0.8, y: -0.32, z: 0.06 };
const { damp } = THREE.MathUtils;

function LunchBox({ open, onToggle, still }: Props & { still: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const spin = useRef({ x: 0, y: still ? 0 : -2.4, dragging: false });
  const lift = useRef(0);
  const { size, viewport } = useThree();

  const parts = useMemo(() => {
    const band = sleeve();
    return {
      lid: sweep(lidProfile, { capEnd: true }),
      tray: sweep(trayProfile, { flutes: 84, capStart: true, capEnd: true }),
      sleeve: band.geometry,
      aspect: band.length / (SLEEVE_HALF * 2),
    };
  }, []);

  const [art, setArt] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    let alive = true;
    drawSleeve(parts.aspect).then((t) => alive && setArt(t));
    return () => {
      alive = false;
    };
  }, [parts.aspect]);

  // Wide screens share the canvas with the headline, so the box sits low, on the plate.
  const wide = size.width >= 1024;
  const baseScale = wide
    ? Math.min(viewport.width * 0.1, viewport.height * 0.165)
    : Math.min(viewport.width * 0.185, viewport.height * 0.25);
  const baseY = wide ? -viewport.height * 0.15 : 0;

  useFrame((state, rawDelta) => {
    if (!rig.current || !lid.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const s = spin.current;
    if (!s.dragging) {
      s.x = damp(s.x, 0, 2.5, dt);
      s.y = damp(s.y, 0, 2.5, dt);
    }
    const k = (lift.current = still ? Number(open) : damp(lift.current, Number(open), 4.5, dt));
    const t = still ? 0 : state.clock.elapsedTime;
    const px = still ? 0 : state.pointer.x;
    const py = still ? 0 : state.pointer.y;

    const g = rig.current;
    g.rotation.x = damp(g.rotation.x, REST.x + s.x - py * 0.14, 8, dt);
    g.rotation.y = damp(g.rotation.y, REST.y + s.y + px * 0.28, 8, dt);
    g.rotation.z = REST.z;
    g.position.set(0, baseY + Math.sin(t * 1.1) * 0.05 - k * baseScale * 0.75, 0);
    g.scale.setScalar(baseScale * (1 - k * 0.36));

    lid.current.position.set(0, k * 1.2, -k * 2.1);
    // Tip the lid towards the viewer so the sleeve stays readable above the food.
    lid.current.rotation.x = k * 0.3;
  });

  const startDrag = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const s = spin.current;
    const from = { px: e.clientX, py: e.clientY, x: s.x, y: s.y };
    s.dragging = true;
    document.body.style.cursor = "grabbing";
    const move = (ev: PointerEvent) => {
      s.y = from.y + (ev.clientX - from.px) * 0.009;
      s.x = THREE.MathUtils.clamp(from.x + (ev.clientY - from.py) * 0.006, -0.7, 0.6);
    };
    const end = () => {
      // Unwind to the nearest full turn instead of spinning all the way back.
      s.y -= Math.round(s.y / (Math.PI * 2)) * Math.PI * 2;
      if (rig.current) {
        const r = rig.current.rotation;
        r.y -= Math.round((r.y - REST.y - s.y) / (Math.PI * 2)) * Math.PI * 2;
      }
      s.dragging = false;
      document.body.style.cursor = "grab";
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };

  return (
    <group
      ref={rig}
      rotation={[REST.x, still ? REST.y : REST.y - 2.4, REST.z]}
      onPointerDown={startDrag}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta < 6) onToggle();
      }}
      onPointerOver={() => {
        if (!spin.current.dragging) document.body.style.cursor = "grab";
      }}
      onPointerOut={() => {
        if (!spin.current.dragging) document.body.style.cursor = "";
      }}
    >
      <mesh geometry={parts.tray} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#f5ae22"
          roughness={0.5}
          clearcoat={0.2}
          clearcoatRoughness={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      <LunchBoxFood />
      <group ref={lid}>
        <mesh geometry={parts.lid} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#fbf1df"
            roughness={0.55}
            clearcoat={0.15}
            clearcoatRoughness={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
        <RoundedBox
          args={[0.8, 0.07, 0.3]}
          radius={0.034}
          position={[0, 0.03, HALF_D + 0.06]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#fbf1df" roughness={0.55} />
        </RoundedBox>
        {art && (
          <mesh geometry={parts.sleeve} castShadow receiveShadow>
            <meshPhysicalMaterial
              map={art}
              roughness={0.6}
              envMapIntensity={0.55}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}
      </group>
    </group>
  );
}

export default function LunchBoxScene(props: Props) {
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Stop rendering once the hero has scrolled out of view.
  const [visible, setVisible] = useState(true);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvas.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Canvas
      ref={canvas}
      shadows="percentage"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 11], fov: 30 }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.NeutralToneMapping }}
      frameloop={visible ? "always" : "never"}
      style={{ touchAction: "pan-y" }}
      role="img"
      aria-label="3D lunch box with a red Frankie's sleeve. Drag to turn it, click to open it."
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[-5, 7, 9]}
        intensity={2.4}
        shadow-mapSize={[2048, 2048]}
        shadow-radius={5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
      />
      {/* Studio lighting built from panels, so no HDR file has to be downloaded */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          intensity={2.2}
          position={[0, 5, 3]}
          rotation-x={Math.PI / 2}
          scale={[8, 4, 1]}
        />
        <Lightformer
          intensity={1.4}
          position={[-6, 1, 3]}
          rotation-y={Math.PI / 2}
          scale={[6, 3, 1]}
        />
        <Lightformer
          intensity={1.2}
          color="#ff8a70"
          position={[6, 0, 2]}
          rotation-y={-Math.PI / 2}
          scale={[6, 4, 1]}
        />
      </Environment>
      <LunchBox {...props} still={still} />
      <mesh position={[0, 0, -2.6]} receiveShadow>
        <planeGeometry args={[60, 40]} />
        <shadowMaterial color="#3a0004" opacity={0.42} />
      </mesh>
    </Canvas>
  );
}
