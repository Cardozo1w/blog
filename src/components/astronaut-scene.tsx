"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox, Stars } from "@react-three/drei";
import * as THREE from "three";

/* A hand-built, toy-like astronaut: no external model, no license strings. */

const SUIT = "#f1f0ec";
const TRIM = "#c7cad2";
const DARK = "#2a2d36";
const ACCENT = "#3d6bff";

function useMaterials() {
  return useMemo(
    () => ({
      suit: new THREE.MeshStandardMaterial({ color: SUIT, roughness: 0.55 }),
      trim: new THREE.MeshStandardMaterial({ color: TRIM, roughness: 0.5, metalness: 0.15 }),
      dark: new THREE.MeshStandardMaterial({ color: DARK, roughness: 0.6 }),
      accent: new THREE.MeshStandardMaterial({ color: ACCENT, emissive: ACCENT, emissiveIntensity: 0.6, roughness: 0.3 }),
      red: new THREE.MeshStandardMaterial({ color: "#ff4d4d", emissive: "#ff4d4d", emissiveIntensity: 0.4 }),
      visor: new THREE.MeshPhysicalMaterial({
        color: "#101a3a",
        metalness: 0.9,
        roughness: 0.06,
        clearcoat: 1,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.4,
      }),
    }),
    []
  );
}

function Limb({
  length,
  radius,
  material,
}: {
  length: number;
  radius: number;
  material: THREE.Material;
}) {
  // capsule hanging down from the pivot
  return (
    <mesh position={[0, -length / 2 - radius * 0.3, 0]} material={material} castShadow>
      <capsuleGeometry args={[radius, length, 8, 16]} />
    </mesh>
  );
}

function Astronaut({ reduce, waveSignal }: { reduce: boolean; waveSignal: number }) {
  const m = useMaterials();
  const root = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const waveStart = useRef(-10);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    waveStart.current = performance.now() / 1000;
  }, [waveSignal]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const now = performance.now() / 1000;
    const px = state.pointer.x;
    const py = state.pointer.y;
    const g = root.current;
    if (!g) return;

    // look toward the cursor
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, px * 0.55, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -py * 0.15, 3, delta);
    if (head.current) {
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, px * 0.25, 4, delta);
      head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -py * 0.2, 4, delta);
    }

    const drift = reduce ? 0 : 1;
    // zero-gravity float
    g.position.y = -0.55 + Math.sin(t * 0.8) * 0.12 * drift;
    g.rotation.z = Math.sin(t * 0.45) * 0.07 * drift;

    // relaxed limbs drifting
    if (armL.current) armL.current.rotation.z = -0.45 - Math.sin(t * 0.9) * 0.08 * drift;
    if (legR.current) legR.current.rotation.x = 0.25 + Math.sin(t * 0.7) * 0.12 * drift;
    if (legL.current) legL.current.rotation.x = -0.1 + Math.sin(t * 0.7 + 1.4) * 0.12 * drift;

    // right arm: wave for ~1.8s after a signal, otherwise float
    if (armR.current) {
      const w = now - waveStart.current;
      if (w >= 0 && w < 1.8) {
        const k = Math.min(1, w / 0.25) * Math.min(1, (1.8 - w) / 0.25);
        armR.current.rotation.z = THREE.MathUtils.lerp(0.45, 2.6, k);
        armR.current.rotation.x = Math.sin(w * 14) * 0.35 * k;
      } else {
        armR.current.rotation.z = THREE.MathUtils.damp(armR.current.rotation.z, 0.45 + Math.sin(t * 0.9) * 0.08 * drift, 4, delta);
        armR.current.rotation.x = THREE.MathUtils.damp(armR.current.rotation.x, 0, 4, delta);
      }
    }
  });

  return (
    <group
      ref={root}
      onClick={(e) => {
        e.stopPropagation();
        waveStart.current = performance.now() / 1000;
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      position={[0, -0.55, 0]}
      scale={0.82}
    >
      {/* torso */}
      <RoundedBox args={[0.95, 1, 0.66]} radius={0.24} smoothness={6} position={[0, 0.35, 0]} material={m.suit} />
      {/* waist ring */}
      <mesh position={[0, -0.12, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.trim}>
        <torusGeometry args={[0.36, 0.07, 12, 32]} />
      </mesh>
      {/* chest panel */}
      <group position={[0, 0.42, 0.34]}>
        <RoundedBox args={[0.46, 0.3, 0.06]} radius={0.04} material={m.trim} />
        <mesh position={[-0.12, 0.04, 0.04]} material={m.accent}>
          <sphereGeometry args={[0.045, 16, 16]} />
        </mesh>
        <mesh position={[0, 0.04, 0.04]} material={m.red}>
          <sphereGeometry args={[0.035, 16, 16]} />
        </mesh>
        <mesh position={[0.11, 0.04, 0.04]} material={m.dark}>
          <boxGeometry args={[0.1, 0.05, 0.02]} />
        </mesh>
        <mesh position={[0, -0.07, 0.035]} material={m.dark}>
          <boxGeometry args={[0.32, 0.035, 0.02]} />
        </mesh>
      </group>
      {/* backpack */}
      <RoundedBox args={[0.82, 0.92, 0.38]} radius={0.12} smoothness={4} position={[0, 0.42, -0.46]} material={m.trim} />
      <mesh position={[0.3, 0.98, -0.5]} material={m.dark}>
        <cylinderGeometry args={[0.05, 0.05, 0.25, 12]} />
      </mesh>

      {/* head */}
      <group ref={head} position={[0, 1.18, 0]}>
        <mesh material={m.suit}>
          <sphereGeometry args={[0.56, 48, 48]} />
        </mesh>
        {/* visor: a squashed sphere pushed forward */}
        <mesh position={[0, 0.02, 0.2]} scale={[1, 0.8, 0.85]} material={m.visor}>
          <sphereGeometry args={[0.45, 48, 48]} />
        </mesh>
        {/* neck ring */}
        <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.trim}>
          <torusGeometry args={[0.34, 0.08, 12, 32]} />
        </mesh>
        {/* ear pucks */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.55 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.trim}>
            <cylinderGeometry args={[0.13, 0.13, 0.08, 24]} />
          </mesh>
        ))}
        {/* antenna */}
        <mesh position={[-0.32, 0.55, -0.05]} rotation={[0, 0, 0.35]} material={m.dark}>
          <cylinderGeometry args={[0.015, 0.015, 0.32, 8]} />
        </mesh>
        <mesh position={[-0.38, 0.71, -0.05]} material={m.accent}>
          <sphereGeometry args={[0.045, 16, 16]} />
        </mesh>
      </group>

      {/* arms (pivot at the shoulder) */}
      <group ref={armR} position={[0.52, 0.72, 0]}>
        <Limb length={0.42} radius={0.15} material={m.suit} />
        <mesh position={[0, -0.72, 0]} material={m.trim}>
          <sphereGeometry args={[0.16, 24, 24]} />
        </mesh>
      </group>
      <group ref={armL} position={[-0.52, 0.72, 0]}>
        <Limb length={0.42} radius={0.15} material={m.suit} />
        <mesh position={[0, -0.72, 0]} material={m.trim}>
          <sphereGeometry args={[0.16, 24, 24]} />
        </mesh>
      </group>

      {/* legs (pivot at the hip) */}
      {[
        { ref: legR, x: 0.22 },
        { ref: legL, x: -0.22 },
      ].map(({ ref, x }) => (
        <group key={x} ref={ref} position={[x, -0.15, 0]}>
          <Limb length={0.38} radius={0.17} material={m.suit} />
          <RoundedBox args={[0.34, 0.2, 0.42]} radius={0.08} position={[0, -0.72, 0.05]} material={m.trim} />
        </group>
      ))}
    </group>
  );
}

function StarField({ reduce }: { reduce: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    if (!reduce) g.rotation.y += delta * 0.012;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, state.pointer.y * 0.05, 2, delta);
  });
  return (
    <group ref={ref}>
      <Stars radius={70} depth={50} count={2600} factor={3.2} saturation={0} fade speed={reduce ? 0 : 0.5} />
    </group>
  );
}

export default function AstronautScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [waveSignal, setWaveSignal] = useState(0);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const hi = setTimeout(() => setWaveSignal((n) => n + 1), 700); // say hi on arrival
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(hi);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.3, 6.2], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        {/* electric-blue rim light: the site's accent */}
        <directionalLight position={[-4, 1.5, -3]} intensity={3.2} color={ACCENT} />
        {/* procedural environment (no files) so the visor has something to reflect */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={3} position={[2, 3, 4]} scale={[4, 1.2, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={6} position={[-1.5, 2.5, 5]} rotation={[0.4, -0.3, 0]} scale={[2.5, 0.5, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={4} position={[-4, 0, 2]} scale={[1, 4, 1]} color={ACCENT} />
          <Lightformer form="ring" intensity={2} position={[0, -3, 3]} scale={2} color="#9fb4ff" />
        </Environment>
        <StarField reduce={reduce} />
        <Astronaut reduce={reduce} waveSignal={waveSignal} />
      </Canvas>
    </div>
  );
}
