"use client";

import { useEffect, useState } from "react";
import { Badge, Button } from "@/components/ui";
import { AiTutorPanel } from "@/features/ai-tutor/AiTutorPanel";
import { toggleSavedStructure, trackStructureView } from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";
import { getStructureDetails } from "./skeletonDataset";
import { getStructureMetaById } from "./structureMapping";
import { useSkeletonStore } from "@/stores/useSkeletonStore";

export function StructureInfoPanel() {
  const [panelTab, setPanelTab] = useState("osteology");
  const [savedNotice, setSavedNotice] = useState("");

  const token = useAuthStore((s) => s.token);
  const hydrate = useAuthStore((s) => s.hydrate);
  const selectedStructureId = useSkeletonStore((s) => s.selectedStructureId);
  const hiddenStructureIds = useSkeletonStore((s) => s.hiddenStructureIds);
  const isolatedStructureId = useSkeletonStore((s) => s.isolatedStructureId);
  const selectStructure = useSkeletonStore((s) => s.selectStructure);
  const toggleHideStructure = useSkeletonStore((s) => s.toggleHideStructure);
  const isolateStructure = useSkeletonStore((s) => s.isolateStructure);

  const details = getStructureDetails(selectedStructureId);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!token || !details) return;
    trackStructureView(token, {
      structureId: details.structureId,
      name: details.displayName,
      systemSlug: "skeletal",
    }).catch(() => {});
  }, [token, details]);

  const handleSaveBookmark = async () => {
    if (!token || !details) {
      setSavedNotice("Sign in on Dashboard to save structures");
      return;
    }
    try {
      const res = await toggleSavedStructure(token, {
        structureId: details.structureId,
        name: details.displayName,
        systemSlug: "skeletal",
      });
      setSavedNotice(res.saved ? "Saved to Dashboard" : "Removed from Dashboard");
    } catch {
      setSavedNotice("Unable to save right now");
    }
  };

  if (!details) {
    return (
      <aside className="flex h-full flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary/90 p-6 text-center">
        <p className="font-display text-lg font-semibold text-text-primary">
          Select a Skeletal Structure
        </p>
        <p className="mt-2 max-w-xs text-sm text-text-secondary">
          Click any bone on the 3D skeleton or use the structure search to inspect its
          landmarks, articulations, and clinical relevance.
        </p>
      </aside>
    );
  }

  const isHidden = hiddenStructureIds.includes(details.structureId);
  const isIsolated = isolatedStructureId === details.structureId;

  return (
    <aside
      aria-label="Selected structure details"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/95"
    >
      <div className="border-b border-border-subtle p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{details.region}</Badge>
          <Badge variant={details.verified ? "success" : "warning"}>
            {details.verified ? "Reviewed Reference" : "Needs Verification"}
          </Badge>
          {details.fmaId && <Badge variant="neutral">{details.fmaId}</Badge>}
        </div>

        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-primary">
          {details.displayName}
        </h2>
        <p className="mt-1 font-mono text-xs text-text-secondary">
          ID: {details.structureId} · {details.laterality}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={isIsolated ? "primary" : "secondary"}
              onClick={() => isolateStructure(details.structureId)}
            >
              {isIsolated ? "Exit Isolation" : "Isolate"}
            </Button>
            <Button
              size="sm"
              variant={isHidden ? "outline" : "secondary"}
              onClick={() => toggleHideStructure(details.structureId)}
            >
              {isHidden ? "Show Structure" : "Hide Structure"}
            </Button>
            <Button size="sm" variant="outline" onClick={handleSaveBookmark}>
              Save
            </Button>
          </div>
          {savedNotice && (
            <span className="font-mono text-[11px] text-accent">{savedNotice}</span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border-subtle pt-3">
          <Button
            size="sm"
            variant={panelTab === "osteology" ? "primary" : "ghost"}
            onClick={() => setPanelTab("osteology")}
          >
            Osteology
          </Button>
          <Button
            size="sm"
            variant={panelTab === "tutor" ? "primary" : "ghost"}
            onClick={() => setPanelTab("tutor")}
          >
            Ask AI Tutor
          </Button>
        </div>
      </div>

      {panelTab === "tutor" ? (
        <div className="flex-1 overflow-hidden p-3">
          <AiTutorPanel
            compact
            structureId={details.structureId}
            structureName={details.displayName}
            bodySystem="skeletal"
            anatomicalRegion={details.region}
          />
        </div>
      ) : (
        <div className="flex-1 space-y-5 overflow-y-auto p-5 text-sm">
          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Anatomical Location
            </h3>
            <p className="mt-1.5 leading-relaxed text-text-primary">{details.location}</p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Description
            </h3>
            <p className="mt-1.5 leading-relaxed text-text-secondary">
              {details.description}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Function
            </h3>
            <p className="mt-1.5 leading-relaxed text-text-secondary">
              {details.function}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Important Landmarks
            </h3>
            <ul className="mt-2 space-y-1.5">
              {details.landmarks.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-text-secondary"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Articulations
            </h3>
            <ul className="mt-2 space-y-1.5">
              {details.articulations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-text-secondary"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface/60 p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-success">
              Clinical Relevance
            </h3>
            <p className="mt-1.5 leading-relaxed text-text-primary">
              {details.clinicalRelevance}
            </p>
          </section>

          {details.relatedStructures.length > 0 && (
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Related Structures
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {details.relatedStructures.map((relId) => {
                  const relMeta = getStructureMetaById(relId);
                  if (!relMeta) return null;
                  return (
                    <button
                      key={relId}
                      type="button"
                      onClick={() => selectStructure(relId)}
                      className="rounded-lg border border-border-subtle bg-bg-primary/70 px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent/50 hover:text-accent cursor-pointer"
                    >
                      {relMeta.displayName}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </aside>
  );
}
