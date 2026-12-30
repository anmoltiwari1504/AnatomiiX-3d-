"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { getMuscleMetaByMeshName } from "@/features/muscles/muscleMapping";
import { useMuscleStore } from "@/stores/useMuscleStore";

const MODEL_PATH = "/models/muscles/muscles.glb";

const BASE_MUSCLE_COLOR = new THREE.Color("#b44c4c");
const HOVER_EMISSIVE = new THREE.Color("#38bdf8");
const SELECTED_COLOR = new THREE.Color("#38bdf8");
const SELECTED_EMISSIVE = new THREE.Color("#0ea5e9");
const ZERO_EMISSIVE = new THREE.Color("#000000");

function configureMeshoptLoader(loader) {
  loader.setMeshoptDecoder(MeshoptDecoder);
}

function initializeMuscleMaterials(root) {
  const disposables = [];
  root.traverse((child) => {
    if (!child.isMesh) return;

    const meta = getMuscleMetaByMeshName(child.name);
    const structureId = meta ? meta.structureId : `unmapped-${child.name}`;

    const originalColor =
      child.material && child.material.color
        ? child.material.color.clone()
        : BASE_MUSCLE_COLOR.clone();

    const material = new THREE.MeshStandardMaterial({
      color: originalColor,
      roughness: 0.52,
      metalness: 0.05,
    });

    child.material = material;
    child.castShadow = true;
    child.receiveShadow = true;
    child.userData.structureId = structureId;
    child.userData.originalColor = originalColor;
    disposables.push(material);
  });
  return disposables;
}

function syncMuscleAppearance(
  root,
  { selectedStructureId, hoveredStructureId, hiddenStructureIds, isolatedStructureId }
) {
  const hiddenSet = new Set(hiddenStructureIds);

  root.traverse((child) => {
    if (!child.isMesh) return;

    const structureId = child.userData.structureId;
    const originalColor = child.userData.originalColor || BASE_MUSCLE_COLOR;
    const material = child.material;
    if (!material) return;

    const isHidden = hiddenSet.has(structureId);
    const isIsolatedOut =
      isolatedStructureId !== null && isolatedStructureId !== structureId;

    child.visible = !isHidden && !isIsolatedOut;

    const isSelected = selectedStructureId === structureId;
    const isHovered = hoveredStructureId === structureId;

    if (isSelected) {
      material.color.copy(SELECTED_COLOR);
      material.emissive.copy(SELECTED_EMISSIVE);
      material.emissiveIntensity = 0.42;
    } else if (isHovered) {
      material.color.copy(originalColor).lerp(HOVER_EMISSIVE, 0.35);
      material.emissive.copy(HOVER_EMISSIVE);
      material.emissiveIntensity = 0.25;
    } else {
      material.color.copy(originalColor);
      material.emissive.copy(ZERO_EMISSIVE);
      material.emissiveIntensity = 0;
    }
  });
}

export function MuscleModel() {
  const gltf = useGLTF(MODEL_PATH, false, false, configureMeshoptLoader);

  const selectedStructureId = useMuscleStore((s) => s.selectedStructureId);
  const hoveredStructureId = useMuscleStore((s) => s.hoveredStructureId);
  const hiddenStructureIds = useMuscleStore((s) => s.hiddenStructureIds);
  const isolatedStructureId = useMuscleStore((s) => s.isolatedStructureId);
  const selectStructure = useMuscleStore((s) => s.selectStructure);
  const hoverStructure = useMuscleStore((s) => s.hoverStructure);

  const rootRef = useRef(null);

  const sceneClone = useMemo(() => {
    const clone = gltf.scene.clone(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scaleFactor = 2.2 / maxDim;

    clone.scale.setScalar(scaleFactor);
    clone.position.set(
      -center.x * scaleFactor,
      -center.y * scaleFactor,
      -center.z * scaleFactor
    );

    return clone;
  }, [gltf.scene]);

  useEffect(() => {
    if (!rootRef.current) return undefined;
    const disposables = initializeMuscleMaterials(rootRef.current);
    return () => {
      for (const material of disposables) {
        material.dispose();
      }
    };
  }, [sceneClone]);

  useEffect(() => {
    if (!rootRef.current) return;
    syncMuscleAppearance(rootRef.current, {
      selectedStructureId,
      hoveredStructureId,
      hiddenStructureIds,
      isolatedStructureId,
    });
  }, [
    sceneClone,
    selectedStructureId,
    hoveredStructureId,
    hiddenStructureIds,
    isolatedStructureId,
  ]);

  useEffect(() => {
    document.body.style.cursor = hoveredStructureId ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredStructureId]);

  return (
    <group ref={rootRef}>
      <primitive
        object={sceneClone}
        onClick={(event) => {
          event.stopPropagation();
          const structureId = event.object?.userData?.structureId;
          if (structureId) {
            selectStructure(structureId);
          }
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          const structureId = event.object?.userData?.structureId;
          if (structureId) {
            hoverStructure(structureId);
          }
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          hoverStructure(null);
        }}
      />
    </group>
  );
}

useGLTF.preload(MODEL_PATH, false, false, configureMeshoptLoader);
