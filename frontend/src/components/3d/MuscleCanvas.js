"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import { MuscleCameraRig } from "./MuscleCameraRig";
import { MuscleModel } from "./MuscleModel";

class MuscleErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "Unable to load 3D muscular system asset.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-danger/30 bg-bg-secondary p-6 text-center">
          <p className="font-display text-lg font-semibold text-danger">
            3D Muscle Viewer Error
          </p>
          <p className="mt-2 max-w-md text-sm text-text-secondary">
            {this.state.message}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function CanvasFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-bg-primary/80">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-accent/25 border-t-accent" />
      <p className="mt-3 font-mono text-xs uppercase tracking-widest text-text-secondary">
        Loading 177 muscular structures...
      </p>
    </div>
  );
}

export function MuscleCanvas() {
  return (
    <MuscleErrorBoundary>
      <div className="relative h-full w-full">
        <Suspense fallback={<CanvasFallback />}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0.75, 0.35, 2.75], fov: 42, near: 0.05, far: 40 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <color attach="background" args={["#080d18"]} />
            <fog attach="fog" args={["#080d18", 8, 18]} />

            <ambientLight intensity={0.5} />
            <hemisphereLight args={["#ffe4e6", "#0f172a", 0.55]} />
            <directionalLight
              position={[3.5, 5, 4]}
              intensity={1.35}
              castShadow
              shadow-mapSize={[1024, 1024]}
            />
            <directionalLight
              position={[-4, 2, -3]}
              intensity={0.55}
              color="#818cf8"
            />
            <directionalLight
              position={[0, -3, 2]}
              intensity={0.25}
              color="#38bdf8"
            />

            <MuscleModel />

            <Grid
              position={[0, -1.16, 0]}
              args={[8, 8]}
              cellSize={0.25}
              cellThickness={0.5}
              cellColor="#1e293b"
              sectionSize={1}
              sectionThickness={1}
              sectionColor="#334155"
              fadeDistance={7}
              infiniteGrid
            />

            <MuscleCameraRig />
          </Canvas>
        </Suspense>
      </div>
    </MuscleErrorBoundary>
  );
}
