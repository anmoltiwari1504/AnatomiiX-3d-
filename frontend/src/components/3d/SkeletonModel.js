"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { getStructureMetaByMeshName } from "@/features/skeleton/structureMapping";
import { useSkeletonStore } from "@/stores/useSkeletonStore";

const MODEL_PATH = "/models/skeleton/skeleton.glb";

const BASE_BONE_COLOR = new THREE.Color("#d8d3c8");
const HOVER_EMISSIVE = new THREE.Color("#38bdf8");
const SELECTED_COLOR = new THREE.Color("#38bdf8");
const SELECTED_EMISSIVE = new THREE.Color("#0ea5e9");
const ZERO_EMISSIVE = new THREE.Color("#000000");

function configureMeshoptLoader(loader) {
  loader.setMeshoptDecoder(MeshoptDecoder);
}

function initializeSkeletonMaterials(root) {
  const disposables = [];
  root.traverse((child) => {
    if (!child.isMesh) return;

    const meta = getStructureMetaByMeshName(child.name);
    const structureId = meta ? meta.structureId : `unmapped-${child.name}`;

    const originalColor =
      child.material && child.material.color
        ? child.material.color.clone()
        : BASE_BONE_COLOR.clone();

    const material = new THREE.MeshStandardMaterial({
      color: originalColor,
      roughness: 0.58,
      metalness: 0.06,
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

function syncSkeletonAppearance(
  root,
  { selectedStructureId, hoveredStructureId, hiddenStructureIds, isolatedStructureId }
) {
  const hiddenSet = new Set(hiddenStructureIds);

  root.traverse((child) => {
    if (!child.isMesh) return;

    const structureId = child.userData.structureId;
    const originalColor = child.userData.originalColor || BASE_BONE_COLOR;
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
      material.emissiveIntensity = 0.38;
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

export function SkeletonModel() {
  const gltf = useGLTF(MODEL_PATH, false, false, configureMeshoptLoader);

  const selectedStructureId = useSkeletonStore((s) => s.selectedStructureId);
  const hoveredStructureId = useSkeletonStore((s) => s.hoveredStructureId);
  const hiddenStructureIds = useSkeletonStore((s) => s.hiddenStructureIds);
  const isolatedStructureId = useSkeletonStore((s) => s.isolatedStructureId);
  const selectStructure = useSkeletonStore((s) => s.selectStructure);
  const hoverStructure = useSkeletonStore((s) => s.hoverStructure);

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
    const disposables = initializeSkeletonMaterials(rootRef.current);
    return () => {
      for (const material of disposables) {
        material.dispose();
      }
    };
  }, [sceneClone]);

  useEffect(() => {
    if (!rootRef.current) return;
    syncSkeletonAppearance(rootRef.current, {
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
