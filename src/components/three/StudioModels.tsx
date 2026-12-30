"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { ModelId } from "@/data/portfolio";

export type RenderMode = "lit" | "clay" | "wireframe";

interface ModelProps {
  modelId: ModelId;
  mode: RenderMode;
  autoRotate: boolean;
}

function StudioMat({
  mode,
  color,
  roughness = 0.45,
  metalness = 0.08,
  emissive = "#000000",
  emissiveIntensity = 0,
}: {
  mode: RenderMode;
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  if (mode === "wireframe") {
    return <meshBasicMaterial color="#161616" wireframe toneMapped={false} />;
  }
  if (mode === "clay") {
    return <meshStandardMaterial color="#e8e2d7" roughness={0.82} metalness={0.02} />;
  }
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

/* 01: Compact Folding Drone */
function DroneModel({ mode }: { mode: RenderMode }) {
  const shellMat = <StudioMat mode={mode} color="#e9eaec" roughness={0.32} metalness={0.08} />;
  const darkMat = <StudioMat mode={mode} color="#1e2024" roughness={0.55} metalness={0.25} />;
  const bladeMat = <StudioMat mode={mode} color="#474c54" roughness={0.38} metalness={0.45} />;
  const copperMat = <StudioMat mode={mode} color="#b88435" roughness={0.3} metalness={0.85} />;

  const arms: Array<{ pos: [number, number, number]; rot: number }> = [
    { pos: [0.58, 0.02, 0.48], rot: -0.65 },
    { pos: [-0.58, 0.02, 0.48], rot: 0.65 },
    { pos: [0.55, 0.04, -0.52], rot: 0.65 },
    { pos: [-0.55, 0.04, -0.52], rot: -0.65 },
  ];

  const rotors: Array<[number, number, number]> = [
    [0.92, 0.04, 0.72],
    [-0.92, 0.04, 0.72],
    [0.88, 0.06, -0.76],
    [-0.88, 0.06, -0.76],
  ];

  return (
    <group position={[0, -0.05, 0]}>
      {/* Main aerodynamic fuselage */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.18, 0.88]} />
        {shellMat}
      </mesh>
      <mesh position={[0, 0.14, -0.05]} castShadow>
        <boxGeometry args={[0.32, 0.08, 0.68]} />
        {shellMat}
      </mesh>

      {/* Dual front obstacle sensors */}
      {[-0.1, 0.1].map((x, i) => (
        <group key={i} position={[x, 0.13, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.065, 0.075, 0.14, 18]} />
            {shellMat}
          </mesh>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.048, 0.048, 0.03, 18]} />
            {darkMat}
          </mesh>
        </group>
      ))}

      {/* Gimbal camera housing */}
      <mesh position={[0, -0.05, 0.42]} castShadow>
        <boxGeometry args={[0.2, 0.16, 0.18]} />
        {darkMat}
      </mesh>
      <mesh position={[0, -0.05, 0.51]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 18]} />
        {darkMat}
      </mesh>

      {/* Four folding arms */}
      {arms.map((arm, idx) => (
        <mesh
          key={idx}
          position={arm.pos}
          rotation={[0, arm.rot, 0]}
          castShadow
        >
          <boxGeometry args={[0.82, 0.055, 0.075]} />
          {shellMat}
        </mesh>
      ))}

      {/* Four brushless motors & twin-blade propellers */}
      {rotors.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.075, 0.09, 20]} />
            {shellMat}
          </mesh>
          <mesh position={[0, 0.045, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.025, 16]} />
            {copperMat}
          </mesh>
          <mesh position={[0, 0.065, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.03, 14]} />
            {darkMat}
          </mesh>
          <mesh
            position={[0, 0.07, 0]}
            rotation={[0, idx % 2 === 0 ? 0.45 : -0.45, 0]}
            castShadow
          >
            <boxGeometry args={[0.68, 0.01, 0.055]} />
            {bladeMat}
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* 02: Open Kitchen & Dining Interior (interactive 3D massing proxy) */
function KitchenModel({ mode }: { mode: RenderMode }) {
  const floorMat = <StudioMat mode={mode} color="#bfa07a" roughness={0.7} />;
  const wallMat = <StudioMat mode={mode} color="#e8e4da" roughness={0.9} />;
  const navyMat = <StudioMat mode={mode} color="#1f3a60" roughness={0.38} metalness={0.12} />;
  const oakMat = <StudioMat mode={mode} color="#d0b082" roughness={0.58} />;
  const mahoganyMat = <StudioMat mode={mode} color="#8a4424" roughness={0.5} />;
  const stoolMat = <StudioMat mode={mode} color="#76a6c2" roughness={0.65} />;
  const steelMat = <StudioMat mode={mode} color="#cfd3d6" roughness={0.22} metalness={0.85} />;

  return (
    <group position={[0, -0.55, 0]}>
      {/* Floor slab & walls */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[2.5, 0.08, 1.9]} />
        {floorMat}
      </mesh>
      <mesh position={[0, 0.68, -0.9]} receiveShadow castShadow>
        <boxGeometry args={[2.5, 1.28, 0.08]} />
        {wallMat}
      </mesh>

      {/* Kitchen Island */}
      <mesh position={[0.62, 0.34, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.6, 1.1]} />
        {oakMat}
      </mesh>
      <mesh position={[0.62, 0.66, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.06, 1.18]} />
        {navyMat}
      </mesh>
      {/* Faucet arc */}
      <mesh position={[0.62, 0.78, -0.05]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.2, 12]} />
        {steelMat}
      </mesh>

      {/* Back cabinetry + oven */}
      <mesh position={[0.92, 0.92, -0.68]} castShadow>
        <boxGeometry args={[0.56, 0.75, 0.32]} />
        {oakMat}
      </mesh>
      <mesh position={[0.92, 0.42, -0.68]} castShadow>
        <boxGeometry args={[0.56, 0.45, 0.32]} />
        {navyMat}
      </mesh>

      {/* Two sky-blue bar stools */}
      {[-0.08, 0.28].map((z, i) => (
        <group key={i} position={[0.14, 0.04, z]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <boxGeometry args={[0.24, 0.05, 0.24]} />
            {stoolMat}
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.1, 0.12, 0.38, 4]} />
            {stoolMat}
          </mesh>
        </group>
      ))}

      {/* Dining Table & 4 Mahogany Chairs */}
      <mesh position={[-0.64, 0.42, 0.16]} castShadow receiveShadow>
        <boxGeometry args={[0.74, 0.05, 0.56]} />
        {mahoganyMat}
      </mesh>
      {[
        [-0.92, -0.06],
        [-0.36, -0.06],
        [-0.92, 0.38],
        [-0.36, 0.38],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow>
          <cylinderGeometry args={[0.02, 0.015, 0.38, 10]} />
          {mahoganyMat}
        </mesh>
      ))}
      {[
        [-0.78, -0.18, 0],
        [-0.5, -0.18, 0],
        [-0.78, 0.5, Math.PI],
        [-0.5, 0.5, Math.PI],
      ].map(([x, z, rot], i) => (
        <group key={i} position={[x, 0.04, z]} rotation={[0, rot, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[0.22, 0.04, 0.22]} />
            {mahoganyMat}
          </mesh>
          <mesh position={[0, 0.44, -0.09]} castShadow>
            <boxGeometry args={[0.2, 0.36, 0.04]} />
            {mahoganyMat}
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* 02: Two-Slice Retro Toaster */
function ToasterModel({ mode }: { mode: RenderMode }) {
  const redMat = <StudioMat mode={mode} color="#a8141c" roughness={0.18} metalness={0.22} />;
  const silverMat = <StudioMat mode={mode} color="#dcdfe2" roughness={0.34} metalness={0.62} />;
  const darkMat = <StudioMat mode={mode} color="#202224" roughness={0.48} metalness={0.25} />;
  const slotMat = <StudioMat mode={mode} color="#171717" roughness={0.85} />;

  return (
    <group position={[0, -0.22, 0]} rotation={[0, -0.45, 0]}>
      {/* Crimson outer shell */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.02, 0.96, 1.56]} />
        {redMat}
      </mesh>
      {/* Top plate */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[0.92, 0.06, 1.44]} />
        {silverMat}
      </mesh>
      {/* Dual bread slots */}
      <mesh position={[-0.2, 0.755, 0]}>
        <boxGeometry args={[0.18, 0.03, 0.92]} />
        {slotMat}
      </mesh>
      <mesh position={[0.2, 0.755, 0]}>
        <boxGeometry args={[0.18, 0.03, 0.92]} />
        {slotMat}
      </mesh>

      {/* Front silver fascia */}
      <mesh position={[0, 0.22, 0.8]} castShadow>
        <boxGeometry args={[0.9, 0.92, 0.07]} />
        {silverMat}
      </mesh>
      {/* Slide slot & carriage lever */}
      <mesh position={[0.02, 0.34, 0.84]}>
        <boxGeometry args={[0.04, 0.56, 0.03]} />
        {slotMat}
      </mesh>
      <mesh position={[0.02, 0.54, 0.92]} castShadow>
        <boxGeometry args={[0.38, 0.09, 0.16]} />
        {silverMat}
      </mesh>
      {/* Three push buttons */}
      {[-0.08, -0.18, -0.28].map((y, idx) => (
        <mesh key={idx} position={[-0.22, y, 0.85]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.045, 0.05, 20]} />
          {darkMat}
        </mesh>
      ))}
      {/* Rotary browning dial */}
      <mesh position={[0.02, -0.2, 0.86]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.07, 28]} />
        {darkMat}
      </mesh>
    </group>
  );
}

/* 03: Timber Lounge & Living Space */
function LivingRoomModel({ mode }: { mode: RenderMode }) {
  const plasterMat = <StudioMat mode={mode} color="#cfc8bc" roughness={0.86} />;
  const woodMat = <StudioMat mode={mode} color="#9e764d" roughness={0.62} />;
  const plantMat = <StudioMat mode={mode} color="#174931" roughness={0.72} />;
  const potMat = <StudioMat mode={mode} color="#dfddd8" roughness={0.35} />;
  const vaseMat = <StudioMat mode={mode} color="#df6a8a" roughness={0.32} />;

  return (
    <group position={[0, -0.55, 0]}>
      {/* Floor & side walls */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[2.3, 0.08, 2.1]} />
        {plasterMat}
      </mesh>
      <mesh position={[-1.1, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 1.38, 2.1]} />
        {plasterMat}
      </mesh>
      <mesh position={[1.1, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 1.38, 2.1]} />
        {plasterMat}
      </mesh>

      {/* Slatted wood partition screens */}
      {[-0.65, -0.52, -0.39, 0.39, 0.52, 0.65].map((x, idx) => (
        <mesh key={idx} position={[x, 0.72, -0.92]} castShadow>
          <boxGeometry args={[0.04, 1.32, 0.06]} />
          {woodMat}
        </mesh>
      ))}

      {/* Low timber coffee table + chair + pink vase */}
      <mesh position={[0, 0.28, -0.22]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.07, 0.56]} />
        {woodMat}
      </mesh>
      <mesh position={[0, 0.14, -0.22]} castShadow>
        <boxGeometry args={[0.68, 0.2, 0.4]} />
        {woodMat}
      </mesh>
      <mesh position={[0.04, 0.4, -0.22]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 0.16, 20]} />
        {vaseMat}
      </mesh>

      {/* Minimalist wooden chair */}
      <group position={[0.02, 0.04, 0.28]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <boxGeometry args={[0.36, 0.04, 0.34]} />
          {woodMat}
        </mesh>
        <mesh position={[0, 0.52, 0.15]} castShadow>
          <boxGeometry args={[0.36, 0.52, 0.04]} />
          {woodMat}
        </mesh>
      </group>

      {/* Left credenza */}
      <mesh position={[-0.86, 0.42, 0.1]} castShadow>
        <boxGeometry args={[0.36, 0.72, 1.1]} />
        {woodMat}
      </mesh>

      {/* Twin potted plants */}
      {[
        [-0.78, 0.75],
        [0.78, 0.25],
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0.04, z]}>
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.14, 0.24, 24]} />
            {potMat}
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <coneGeometry args={[0.28, 0.65, 8]} />
            {plantMat}
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* 04: Forged Claw Hammer */
function HammerModel({ mode }: { mode: RenderMode }) {
  const steelMat = <StudioMat mode={mode} color="#7c8085" roughness={0.28} metalness={0.85} />;
  const woodMat = <StudioMat mode={mode} color="#9c5424" roughness={0.55} metalness={0.05} />;
  const gripMat = <StudioMat mode={mode} color="#1e1f22" roughness={0.78} metalness={0.08} />;

  return (
    <group rotation={[0, 0, -0.52]} position={[0.1, 0, 0]}>
      {/* Wooden shaft */}
      <mesh position={[0, -0.05, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.075, 1.15, 24]} />
        {woodMat}
      </mesh>
      {/* Black rubber lower grip */}
      <mesh position={[0, -0.78, 0]} castShadow>
        <cylinderGeometry args={[0.078, 0.086, 0.72, 24]} />
        {gripMat}
      </mesh>
      {/* Metal collar */}
      <mesh position={[0, 0.52, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.075, 0.18, 24]} />
        {steelMat}
      </mesh>
      {/* Forged head bridge */}
      <mesh position={[0, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.095, 0.095, 0.34, 24]} />
        {steelMat}
      </mesh>
      {/* Striking bell */}
      <mesh position={[-0.25, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.145, 0.11, 0.2, 24]} />
        {steelMat}
      </mesh>
      {/* Curved claw horn */}
      <mesh position={[0.25, 0.74, 0]} rotation={[0, 0, -0.45]} castShadow>
        <boxGeometry args={[0.34, 0.1, 0.14]} />
        {steelMat}
      </mesh>
    </group>
  );
}

/* 05: Stylized Iron Battle Axe */
function AxeModel({ mode }: { mode: RenderMode }) {
  const ironMat = <StudioMat mode={mode} color="#4d5257" roughness={0.44} metalness={0.78} />;
  const woodMat = <StudioMat mode={mode} color="#82532b" roughness={0.62} />;
  const wrapMat = <StudioMat mode={mode} color="#a8262e" roughness={0.68} />;

  const bladeGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.22);
    shape.lineTo(-0.34, -0.42);
    shape.quadraticCurveTo(-0.62, 0.02, -0.32, 0.46);
    shape.lineTo(0, 0.24);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
  }, []);

  return (
    <group position={[0.12, -0.05, 0]}>
      {/* Upper shaft */}
      <mesh position={[0, 0.32, 0]} rotation={[0, 0, -0.06]} castShadow>
        <cylinderGeometry args={[0.062, 0.068, 1.35, 20]} />
        {woodMat}
      </mesh>
      {/* Red leather handle wrap */}
      <mesh position={[0.04, -0.62, 0]} rotation={[0, 0, 0.04]} castShadow>
        <cylinderGeometry args={[0.078, 0.072, 0.68, 20]} />
        {wrapMat}
      </mesh>
      {/* Iron collars */}
      <mesh position={[0.03, -0.27, 0]} castShadow>
        <cylinderGeometry args={[0.095, 0.095, 0.07, 24]} />
        {ironMat}
      </mesh>
      <mesh position={[-0.02, 0.66, 0]} castShadow>
        <cylinderGeometry args={[0.095, 0.095, 0.32, 24]} />
        {ironMat}
      </mesh>
      {/* Crescent axe blade */}
      <mesh geometry={bladeGeo} position={[-0.06, 0.64, -0.04]} castShadow>
        {ironMat}
      </mesh>
    </group>
  );
}

export function StudioModelRig({ modelId, mode, autoRotate }: ModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.38;
    }
  });

  return (
    <group ref={groupRef}>
      {modelId === "drone" && <DroneModel mode={mode} />}
      {modelId === "kitchen" && <KitchenModel mode={mode} />}
      {modelId === "toaster" && <ToasterModel mode={mode} />}
      {modelId === "livingroom" && <LivingRoomModel mode={mode} />}
      {modelId === "hammer" && <HammerModel mode={mode} />}
      {modelId === "axe" && <AxeModel mode={mode} />}
    </group>
  );
}
