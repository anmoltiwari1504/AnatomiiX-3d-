"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/layout";
import { Badge, Button, LoadingState } from "@/components/ui";
import { useMuscleStore } from "@/stores/useMuscleStore";
import { ALL_MUSCLE_META, getMuscleMetaById } from "./muscleMapping";
import { MuscleInfoPanel } from "./MuscleInfoPanel";

const MuscleCanvas = dynamic(
  () => import("@/components/3d/MuscleCanvas").then((mod) => mod.MuscleCanvas),
  {
    ssr: false,
    loading: () => (
      <LoadingState
        className="h-full border-0 bg-bg-primary"
        title="Initializing 3D Muscular System"
        description="Loading Three.js scene and 177 muscle structures..."
      />
    ),
  }
);

const CAMERA_PRESETS = [
  { id: "front", label: "Front (Anterior)" },
  { id: "posterior", label: "Posterior (Back)" },
  { id: "left", label: "Left" },
  { id: "right", label: "Right" },
  { id: "reset", label: "Reset" },
];

export function MuscleViewerWorkspace() {
  const viewerContainerRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const hoveredStructureId = useMuscleStore((s) => s.hoveredStructureId);
  const hiddenStructureIds = useMuscleStore((s) => s.hiddenStructureIds);
  const isolatedStructureId = useMuscleStore((s) => s.isolatedStructureId);
  const searchQuery = useMuscleStore((s) => s.searchQuery);
  const setCameraPreset = useMuscleStore((s) => s.setCameraPreset);
  const showAllStructures = useMuscleStore((s) => s.showAllStructures);
  const selectStructure = useMuscleStore((s) => s.selectStructure);
  const setSearchQuery = useMuscleStore((s) => s.setSearchQuery);

  const hoveredMeta = getMuscleMetaById(hoveredStructureId);

  const filteredMuscles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_MUSCLE_META.filter(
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
        {/* Header & System Mode Switcher */}
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Muscular System Mode</Badge>
              <Badge variant="neutral">{ALL_MUSCLE_META.length} Structures</Badge>
              <div className="ml-1 inline-flex rounded-xl border border-border-subtle bg-bg-secondary p-1">
                <Button href="/viewer" size="sm" variant="ghost">
                  Skeletal 3D
                </Button>
                <Button href="/muscles" size="sm" variant="primary">
                  Muscular 3D
                </Button>
              </div>
            </div>
            <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
              3D Human Muscular System Viewer
            </h1>
          </div>

          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="muscle-search" className="sr-only">
              Search muscular structure
            </label>
            <input
              id="muscle-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search muscle (e.g., deltoid, trapezius, soleus)..."
              className="h-11 w-full rounded-xl border border-border-subtle bg-bg-secondary px-4 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none"
            />
            {filteredMuscles.length > 0 && (
              <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary shadow-2xl">
                {filteredMuscles.map((item) => (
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

            <div className="relative h-[58vh] min-h-[420px] w-full flex-1 bg-bg-primary lg:h-[68vh]">
              <MuscleCanvas />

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

              <div className="pointer-events-none absolute right-4 bottom-4 hidden rounded-xl border border-border-subtle bg-bg-secondary/80 px-3 py-1.5 font-mono text-[11px] text-text-secondary sm:block">
                Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Click: Select
              </div>
            </div>

            <div className="border-t border-border-subtle px-4 py-2.5 text-xs text-text-secondary">
              3D Model: BodyParts3D, © DBCLS (CC BY-SA 2.1 Japan), adapted by OrganUI.{" "}
              <a
                href="/models/muscles/ATTRIBUTION.md"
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
            <MuscleInfoPanel />
          </div>
        </div>
      </Container>
    </div>
  );
}
