"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Grid, Line, OrbitControls } from "@react-three/drei";
import { computeJointKinematics } from "@/features/biomechanics/kinematicsEngine";

function SegmentCylinder({ start, end, color = "#cbd5e1", radius = 0.045 }) {
  const { position, quaternion, length } = useMemo(() => {
    const p1 = new THREE.Vector3(...start);
    const p2 = new THREE.Vector3(...end);
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length() || 0.001;
    const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { position: mid, quaternion: quat, length: len };
  }, [start, end]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius, length, 24]} />
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.1} />
    </mesh>
  );
}

function JointSchematicScene({ moduleConfig, angleDeg, isContracting }) {
  const { distalEnd, insertionPoint } = useMemo(
    () =>
      computeJointKinematics({
        angleDeg,
        axisVector: moduleConfig.axisVector,
        originPoint: moduleConfig.originPoint,
        insertionOffset: moduleConfig.insertionOffset,
      }),
    [angleDeg, moduleConfig]
  );

  const isCoronal = Math.abs(moduleConfig.axisVector[2]) > 0.5;

  return (
    <>
      {/* Proximal Segment */}
      <SegmentCylinder start={[0, 0, 0]} end={[0, 0.8, 0]} color="#94a3b8" radius={0.05} />

      {/* Joint Fulcrum */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial
          color={moduleConfig.planeColor}
          emissive={moduleConfig.planeColor}
          emissiveIntensity={0.25}
          roughness={0.35}
        />
      </mesh>

      {/* Distal Segment */}
      <SegmentCylinder start={[0, 0, 0]} end={distalEnd} color="#e2e8f0" radius={0.042} />
      <mesh position={distalEnd}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.4} />
      </mesh>

      {/* Movement Plane Ring */}
      <mesh rotation={isCoronal ? [0, 0, 0] : [0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.92, 0.008, 12, 72]} />
        <meshBasicMaterial color={moduleConfig.planeColor} transparent opacity={0.45} />
      </mesh>

      {/* Origin Point */}
      <mesh position={moduleConfig.originPoint}>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={0.4} />
      </mesh>

      {/* Insertion Point */}
      <mesh position={insertionPoint}>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={0.4} />
      </mesh>

      {/* Muscle Line of Pull */}
      <Line
        points={[moduleConfig.originPoint, insertionPoint]}
        color={isContracting ? "#34d399" : "#fbbf24"}
        lineWidth={3}
      />
    </>
  );
}

export function BiomechanicsCanvas({ moduleConfig, angleDeg, isContracting }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [1.7, 0.55, 2.0], fov: 42 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#080d18"]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 3]} intensity={1.2} />
      <directionalLight position={[-3, 1, -2]} intensity={0.5} color="#818cf8" />

      <JointSchematicScene
        moduleConfig={moduleConfig}
        angleDeg={angleDeg}
        isContracting={isContracting}
      />

      <Grid
        position={[0, -1.05, 0]}
        args={[6, 6]}
        cellSize={0.25}
        cellThickness={0.5}
        cellColor="#1e293b"
        sectionSize={1}
        sectionThickness={1}
        sectionColor="#334155"
        fadeDistance={6}
        infiniteGrid
      />

      <OrbitControls enableDamping dampingFactor={0.08} minDistance={1.1} maxDistance={4.5} />
    </Canvas>
  );
}
