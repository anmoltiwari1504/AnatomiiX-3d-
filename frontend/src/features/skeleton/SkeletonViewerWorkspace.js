"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/layout";
import { Badge, Button, LoadingState } from "@/components/ui";
import { useSkeletonStore } from "@/stores/useSkeletonStore";
import { ALL_STRUCTURE_META, getStructureMetaById } from "./structureMapping";
import { StructureInfoPanel } from "./StructureInfoPanel";

const SkeletonCanvas = dynamic(
  () => import("@/components/3d/SkeletonCanvas").then((mod) => mod.SkeletonCanvas),
  {
    ssr: false,
    loading: () => (
      <LoadingState
        className="h-full border-0 bg-bg-primary"
        title="Initializing 3D WebGL Viewer"
        description="Loading Three.js scene and skeletal geometry..."
      />
    ),
  }
);

const CAMERA_PRESETS = [
  { id: "front", label: "Front" },
  { id: "back", label: "Back" },
  { id: "left", label: "Left" },
  { id: "right", label: "Right" },
  { id: "reset", label: "Reset" },
];

export function SkeletonViewerWorkspace() {
  const viewerContainerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const hoveredStructureId = useSkeletonStore((s) => s.hoveredStructureId);
  const hiddenStructureIds = useSkeletonStore((s) => s.hiddenStructureIds);
  const isolatedStructureId = useSkeletonStore((s) => s.isolatedStructureId);
  const searchQuery = useSkeletonStore((s) => s.searchQuery);
  const setCameraPreset = useSkeletonStore((s) => s.setCameraPreset);
  const showAllStructures = useSkeletonStore((s) => s.showAllStructures);
  const selectStructure = useSkeletonStore((s) => s.selectStructure);
  const setSearchQuery = useSkeletonStore((s) => s.setSearchQuery);

  const hoveredMeta = getStructureMetaById(hoveredStructureId);

  const filteredStructures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_STRUCTURE_META.filter(
      (item) =>
        item.displayName.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.structureId.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [searchQuery]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!viewerContainerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await viewerContainerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy
    }
  };

  return (
    <div className="py-6 sm:py-8">
      <Container>
        {/* Header & Search Bar */}
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Phase 2 · Interactive Osteology</Badge>
              <Badge variant="neutral">{ALL_STRUCTURE_META.length} Structures</Badge>
              <div className="ml-1 inline-flex rounded-xl border border-border-subtle bg-bg-secondary p-1">
                <Button href="/viewer" size="sm" variant="primary">
                  Skeletal 3D
                </Button>
                <Button href="/muscles" size="sm" variant="ghost">
                  Muscular 3D
                </Button>
              </div>
            </div>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
              3D Human Skeleton Viewer
            </h1>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="bone-search" className="sr-only">
              Search skeletal structure
            </label>
            <input
              id="bone-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bone (e.g., femur, atlas, clavicle)..."
              className="h-11 w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none"
            />
            {filteredStructures.length > 0 && (
              <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary shadow-2xl">
                {filteredStructures.map((item) => (
                  <button
                    key={item.structureId}
                    type="button"
                    onClick={() => {
                      selectStructure(item.structureId);
                      setSearchQuery("");
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors hover:bg-surface cursor-pointer"
                  >
                    <span className="font-medium text-text-primary">
                      {item.displayName}
                    </span>
                    <span className="font-mono text-[11px] text-text-secondary">
                      {item.region}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Workspace Grid */}
        <div
          ref={viewerContainerRef}
          className={`grid gap-5 ${
            isFullscreen
              ? "h-screen w-screen bg-bg-primary p-4 lg:grid-cols-12"
              : "lg:grid-cols-12"
          }`}
        >
          {/* 3D Viewport */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary lg:col-span-8">
            {/* Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-4 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {CAMERA_PRESETS.map((preset) => (
                  <Button
                    key={preset.id}
                    size="sm"
                    variant="secondary"
                    onClick={() => setCameraPreset(preset.id)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(hiddenStructureIds.length > 0 || isolatedStructureId) && (
                  <Button size="sm" variant="outline" onClick={showAllStructures}>
                    Show All
                    {hiddenStructureIds.length > 0
                      ? ` (${hiddenStructureIds.length} hidden)`
                      : ""}
                  </Button>
                )}
                <Button size="sm" variant="ghost" onClick={toggleFullscreen}>
                  {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                </Button>
              </div>
            </div>

            {/* Canvas Area */}
            <div className="relative h-[58vh] min-h-[420px] w-full flex-1 bg-bg-primary lg:h-[68vh]">
              <SkeletonCanvas />

              {/* Hover Pill */}
              {hoveredMeta && (
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-border-accent bg-bg-secondary/90 px-3.5 py-2 backdrop-blur-sm">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {hoveredMeta.region}
                  </p>
                  <p className="text-sm font-medium text-text-primary">
                    {hoveredMeta.displayName}
                  </p>
                </div>
              )}

              {/* Controls Hint */}
              <div className="pointer-events-none absolute right-4 bottom-4 hidden rounded-xl border border-border-subtle bg-bg-secondary/80 px-3 py-1.5 font-mono text-[11px] text-text-secondary sm:block">
                Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Click: Select
              </div>
            </div>

            {/* Attribution Footer */}
            <div className="border-t border-border-subtle px-4 py-2.5 text-xs text-text-secondary">
              3D Model: BodyParts3D, © DBCLS (CC BY-SA 2.1 Japan), adapted by OrganUI.{" "}
              <a
                href="/models/skeleton/ATTRIBUTION.md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                License &amp; Attribution
              </a>
            </div>
          </div>

          {/* Information Panel */}
          <div className="h-[540px] lg:col-span-4 lg:h-auto lg:max-h-[calc(68vh+6.25rem)]">
            <StructureInfoPanel />
          </div>
        </div>
      </Container>
    </div>
  );
}
