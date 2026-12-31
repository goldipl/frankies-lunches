"use client";

import { useMemo } from "react";
import * as THREE from "three";

/** Small deterministic generator, so the food lands in the same place every time. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function lettuceGeometry(radius: number) {
  const ring = new THREE.RingGeometry(0.05, radius, 120, 10);
  const p = ring.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const r = Math.hypot(x, y) / radius;
    const a = Math.atan2(y, x);
    p.setZ(i, r ** 4 * (Math.sin(a * 13) * 0.07 + Math.sin(a * 7 + 1) * 0.05));
  }
  ring.computeVertexNormals();
  return ring;
}

function Burger() {
  const { bun, seeds, lettuce } = useMemo(() => {
    const pts = [new THREE.Vector2(0, 0)];
    pts.push(new THREE.Vector2(0.7, 0), new THREE.Vector2(0.77, 0.06));
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * (Math.PI / 2);
      pts.push(new THREE.Vector2(Math.cos(a) * 0.79, 0.12 + Math.sin(a) * 0.44));
    }
    const rand = seeded(11);
    return {
      bun: new THREE.LatheGeometry(pts, 64),
      lettuce: lettuceGeometry(0.9),
      seeds: Array.from({ length: 46 }, () => {
        const polar = Math.sqrt(rand()) * 1.05;
        const az = rand() * Math.PI * 2;
        const x = Math.sin(polar) * Math.cos(az) * 0.79;
        const z = Math.sin(polar) * Math.sin(az) * 0.79;
        const y = 0.12 + Math.cos(polar) * 0.445;
        return { pos: [x, y, z] as const, rot: [z * 0.9, rand() * 6, -x * 0.9] as const };
      }),
    };
  }, []);

  return (
    <group position={[-0.78, -0.82, 0]} rotation={[0.08, 0.3, 0.04]}>
      <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.78, 0.7, 0.24, 64]} />
        <meshStandardMaterial color="#d98d3a" roughness={0.6} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.37, 0]}>
        <cylinderGeometry args={[0.81, 0.81, 0.2, 64]} />
        <meshStandardMaterial color="#4f2413" roughness={0.9} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.49, 0]} rotation={[0, 0.5, 0]}>
        <boxGeometry args={[1.24, 0.035, 1.24]} />
        <meshStandardMaterial color="#ffb01f" roughness={0.45} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.74, 0.74, 0.08, 64]} />
        <meshStandardMaterial color="#d8261c" roughness={0.35} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={lettuce}
        position={[0, 0.62, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial color="#79b52f" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <group position={[0, 0.65, 0]}>
        <mesh castShadow receiveShadow geometry={bun}>
          <meshPhysicalMaterial
            color="#d98327"
            roughness={0.42}
            clearcoat={0.35}
            clearcoatRoughness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
        {seeds.map((s, i) => (
          <mesh key={i} position={s.pos} rotation={s.rot} scale={[0.036, 0.014, 0.022]}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshStandardMaterial color="#fff0cf" roughness={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Fries() {
  const fries = useMemo(() => {
    const rand = seeded(29);
    return Array.from({ length: 44 }, (_, i) => ({
      pos: [
        0.95 + (rand() - 0.5) * 0.5,
        -0.7 + (i / 44) * 0.75,
        -0.57 + (rand() - 0.5) * 0.4,
      ] as const,
      rot: [(rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.6] as const,
      len: 0.5 + rand() * 0.3,
      color: ["#f9c64a", "#f3b431", "#ffd569"][i % 3],
    }));
  }, []);
  return fries.map((f, i) => (
    <mesh key={i} castShadow receiveShadow position={f.pos} rotation={f.rot}>
      <boxGeometry args={[f.len, 0.095, 0.095]} />
      <meshStandardMaterial color={f.color} roughness={0.6} />
    </mesh>
  ));
}

function Salad() {
  const { leaves, leaf } = useMemo(() => {
    const rand = seeded(53);
    return {
      leaf: lettuceGeometry(0.34),
      leaves: Array.from({ length: 16 }, (_, i) => ({
        pos: [
          0.95 + (rand() - 0.5) * 0.95,
          -0.62 + i * 0.026,
          0.65 + (rand() - 0.5) * 0.55,
        ] as const,
        rot: [-Math.PI / 2 + (rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1, rand() * 6] as const,
        color: ["#6fae2c", "#8cc63f", "#4f8f24"][i % 3],
      })),
    };
  }, []);
  const tomatoes = [
    [0.62, -0.12, 0.5],
    [0.98, -0.06, 0.82],
    [1.32, -0.12, 0.52],
  ] as const;
  const cucumbers = [
    [0.68, -0.13, 0.9, 0.3],
    [1.02, -0.08, 0.42, -0.35],
    [1.34, -0.12, 0.88, 0.25],
  ] as const;
  return (
    <>
      {leaves.map((l, i) => (
        <mesh key={i} castShadow receiveShadow geometry={leaf} position={l.pos} rotation={l.rot}>
          <meshStandardMaterial color={l.color} roughness={0.55} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {tomatoes.map((p, i) => (
        <mesh key={i} castShadow receiveShadow position={p}>
          <sphereGeometry args={[0.17, 32, 24]} />
          <meshPhysicalMaterial color="#e0241b" roughness={0.18} clearcoat={0.8} />
        </mesh>
      ))}
      {cucumbers.map(([x, y, z, tilt], i) => (
        <group key={i} position={[x, y, z]} rotation={[tilt, 0, tilt]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.05, 40]} />
            <meshStandardMaterial color="#3f7f2a" roughness={0.5} />
          </mesh>
          <mesh receiveShadow>
            <cylinderGeometry args={[0.16, 0.16, 0.054, 40]} />
            <meshStandardMaterial color="#d8ecab" roughness={0.4} />
          </mesh>
        </group>
      ))}
    </>
  );
}

export function LunchBoxFood() {
  return (
    <>
      <Burger />
      <Fries />
      <Salad />
      <mesh position={[0.2, -0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 0.66, 2.35]} />
        <meshStandardMaterial color="#f7b733" roughness={0.6} />
      </mesh>
      <mesh position={[0.97, -0.5, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.66, 0.06]} />
        <meshStandardMaterial color="#f7b733" roughness={0.6} />
      </mesh>
    </>
  );
}
