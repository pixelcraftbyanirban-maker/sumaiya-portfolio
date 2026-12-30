"use client";

import { useState, useRef, Component, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Lightformer,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { RotateCcw, Play, Pause } from "lucide-react";
import type { ModelId } from "@/data/portfolio";
import { StudioModelRig, type RenderMode } from "./StudioModels";

interface Viewport3DProps {
  modelId: ModelId;
  title: string;
  topology: string;
  className?: string;
  compact?: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function Viewport3D({
  modelId,
  title,
  topology,
  className = "",
  compact = false,
}: Viewport3DProps) {
  const [mode, setMode] = useState<RenderMode>("lit");
  const [autoRotate, setAutoRotate] = useState(true);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const handleReset = () => {
    controlsRef.current?.reset();
  };

  return (
    <div
      className={`relative rounded-[20px] border border-[#111111]/15 bg-[#f3f1ea] overflow-hidden ${className}`}
    >
      {/* Top viewport HUD */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#faf9f5]/92 border border-[#111111]/15 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#ff6b42]" aria-hidden="true" />
          <span className="font-mono-body text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-[#111111]">
            {title}
          </span>
          {!compact && (
            <span className="hidden sm:inline font-mono-body text-[10px] text-[#5d5c56]">
              · {topology}
            </span>
          )}
        </div>

        {/* Mode & Turntable Controls */}
        <div
          role="toolbar"
          aria-label="3D viewport shading and camera controls"
          className="pointer-events-auto inline-flex items-center gap-1 p-1 rounded-full bg-[#faf9f5]/92 border border-[#111111]/15 backdrop-blur-sm"
        >
          {(["lit", "clay", "wireframe"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={`px-2.5 py-1 rounded-full font-mono-body text-[10px] uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                mode === m
                  ? "bg-[#111111] text-[#faf9f5]"
                  : "text-[#111111] hover:bg-[#111111]/10"
              }`}
            >
              {m}
            </button>
          ))}

          <span className="w-px h-3.5 bg-[#111111]/15 mx-0.5" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setAutoRotate((r) => !r)}
            aria-label={autoRotate ? "Pause turntable rotation" : "Play turntable rotation"}
            aria-pressed={autoRotate}
            title={autoRotate ? "Pause turntable" : "Resume turntable"}
            className="p-1.5 rounded-full hover:bg-[#111111]/10 text-[#111111] cursor-pointer"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset camera view"
            title="Reset camera"
            className="p-1.5 rounded-full hover:bg-[#111111]/10 text-[#111111] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 3D Canvas with accessible graceful fallback */}
      <div
        className={
          compact
            ? "aspect-[4/3] sm:aspect-[16/10] w-full"
            : "aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[440px] w-full"
        }
      >
        <CanvasErrorBoundary
          fallback={
            <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#f3f1ea]">
              <p className="font-display text-2xl uppercase">3D VIEWPORT FALLBACK</p>
              <p className="mt-2 font-mono-body text-xs text-[#5d5c56] max-w-md">
                WebGL is disabled in this browser environment. Asset: {title} ({topology}).
              </p>
            </div>
          }
        >
          <Canvas
            frameloop={autoRotate ? "always" : "demand"}
            shadows="percentage"
            dpr={[1, 1.5]}
            camera={{ position: [2.4, 1.45, 2.7], fov: 38 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <color attach="background" args={["#f3f1ea"]} />

            <ambientLight intensity={mode === "wireframe" ? 0.9 : 0.44} />
            <hemisphereLight args={["#fffaf0", "#d4cfc4", 0.58]} />
            <directionalLight
              position={[4.2, 5.5, 4.0]}
              intensity={mode === "wireframe" ? 0.2 : 1.5}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight
              position={[-3.5, 2.2, -3.2]}
              intensity={0.55}
              color="#d8e9ff"
            />

            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={2.1}
                color="#fff6e6"
                position={[3, 4, 3]}
                scale={[6, 4, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.1}
                color="#dcebff"
                position={[-4, 2, -2]}
                scale={[5, 4, 1]}
                target={[0, 0, 0]}
              />
            </Environment>

            <StudioModelRig
              modelId={modelId}
              mode={mode}
              autoRotate={autoRotate}
            />

            {mode !== "wireframe" && (
              <ContactShadows
                position={[0, -0.78, 0]}
                opacity={0.34}
                scale={6.5}
                blur={2.4}
                far={3.5}
              />
            )}

            <OrbitControls
              ref={controlsRef}
              enableDamping
              dampingFactor={0.07}
              enablePan={false}
              minDistance={1.7}
              maxDistance={5.8}
              minPolarAngle={0.25}
              maxPolarAngle={Math.PI / 2 + 0.12}
            />
          </Canvas>
        </CanvasErrorBoundary>
      </div>

      {/* Bottom interaction cue */}
      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono-body text-[10px] uppercase tracking-[0.08em] text-[#5d5c56]">
        <span className="px-2.5 py-1 rounded-full bg-[#faf9f5]/85 border border-[#111111]/10">
          Interactive 3D Study · Drag to orbit
        </span>
        <span className="hidden sm:inline px-2.5 py-1 rounded-full bg-[#faf9f5]/85 border border-[#111111]/10">
          Mode: {mode}
        </span>
      </div>
    </div>
  );
}
