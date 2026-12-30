"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMuscleStore } from "@/stores/useMuscleStore";

const PRESET_POSITIONS = {
  reset: new THREE.Vector3(0.75, 0.35, 2.75),
  front: new THREE.Vector3(0, 0.15, 2.85),
  posterior: new THREE.Vector3(0, 0.15, -2.85),
  left: new THREE.Vector3(-2.85, 0.15, 0),
  right: new THREE.Vector3(2.85, 0.15, 0),
};

const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

export function MuscleCameraRig() {
  const controlsRef = useRef(null);
  const { camera } = useThree();
  const cameraPreset = useMuscleStore((s) => s.cameraPreset);
  const cameraTrigger = useMuscleStore((s) => s.cameraTrigger);

  const animatingRef = useRef(false);
  const desiredPosRef = useRef(PRESET_POSITIONS.reset.clone());

  useEffect(() => {
    if (cameraTrigger === 0) return;
    const nextPos = PRESET_POSITIONS[cameraPreset] || PRESET_POSITIONS.reset;
    desiredPosRef.current.copy(nextPos);
    animatingRef.current = true;
  }, [cameraPreset, cameraTrigger]);

  useFrame((_, delta) => {
    if (!animatingRef.current || !controlsRef.current) return;

    const lerpFactor = Math.min(1, delta * 7);
    camera.position.lerp(desiredPosRef.current, lerpFactor);
    controlsRef.current.target.lerp(DEFAULT_TARGET, lerpFactor);
    controlsRef.current.update();

    if (camera.position.distanceTo(desiredPosRef.current) < 0.015) {
      camera.position.copy(desiredPosRef.current);
      controlsRef.current.target.copy(DEFAULT_TARGET);
      controlsRef.current.update();
      animatingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      minDistance={0.65}
      maxDistance={5.5}
      onStart={() => {
        animatingRef.current = false;
      }}
    />
  );
}
