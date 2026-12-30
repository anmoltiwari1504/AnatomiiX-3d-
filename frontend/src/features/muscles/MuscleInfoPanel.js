"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge, Button } from "@/components/ui";
import { AiTutorPanel } from "@/features/ai-tutor/AiTutorPanel";
import {
  fetchStructureById,
  toggleSavedStructure,
  trackStructureView,
} from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";
import { useMuscleStore } from "@/stores/useMuscleStore";
import { getMuscleDetails } from "./muscleDataset";
import { getMuscleMetaById } from "./muscleMapping";

export function MuscleInfoPanel() {
  const [panelTab, setPanelTab] = useState("myology");
  const [dbRecord, setDbRecord] = useState(null);
  const [savedNotice, setSavedNotice] = useState("");

  const token = useAuthStore((s) => s.token);
  const hydrate = useAuthStore((s) => s.hydrate);
  const selectedStructureId = useMuscleStore((s) => s.selectedStructureId);
  const hiddenStructureIds = useMuscleStore((s) => s.hiddenStructureIds);
  const isolatedStructureId = useMuscleStore((s) => s.isolatedStructureId);
  const selectStructure = useMuscleStore((s) => s.selectStructure);
  const toggleHideStructure = useMuscleStore((s) => s.toggleHideStructure);
  const isolateStructure = useMuscleStore((s) => s.isolateStructure);

  const details = getMuscleDetails(selectedStructureId);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!selectedStructureId) return undefined;
    let active = true;
    fetchStructureById(selectedStructureId)
      .then((res) => {
        if (active && res?.structure) {
          setDbRecord(res.structure);
        } else if (active) {
          setDbRecord(null);
        }
      })
      .catch(() => {
        if (active) setDbRecord(null);
      });
    return () => {
      active = false;
    };
  }, [selectedStructureId]);

  useEffect(() => {
    if (!token || !details) return;
    trackStructureView(token, {
      structureId: details.structureId,
      name: details.displayName,
      systemSlug: details.systemSlug,
    }).catch(() => {});
  }, [token, details]);

  if (!details) {
    return (
      <aside className="flex h-full flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary/90 p-6 text-center">
        <p className="font-display text-lg font-semibold text-text-primary">
          Select a Muscle Structure
        </p>
        <p className="mt-2 max-w-xs text-sm text-text-secondary">
          Click any muscle on the 3D model or search above to inspect its origin,
          insertion, action, innervation, and blood supply.
        </p>
      </aside>
    );
  }

  const dbMuscle = dbRecord?.muscleDetails;
  const origin = dbMuscle?.origin || details.origin;
  const insertion = dbMuscle?.insertion || details.insertion;
  const action = dbMuscle?.action || details.action;
  const innervation = dbMuscle?.innervation || details.innervation;
  const bloodSupply = dbMuscle?.bloodSupply || details.bloodSupply;
  const clinicalRelevance = dbRecord?.clinicalRelevance || details.clinicalRelevance;
  const isVerified = Boolean(dbRecord) || details.verified;

  const isHidden = hiddenStructureIds.includes(details.structureId);
  const isIsolated = isolatedStructureId === details.structureId;

  const handleSaveBookmark = async () => {
    if (!token) {
      setSavedNotice("Sign in on Dashboard to save muscles");
      return;
    }
    try {
      const res = await toggleSavedStructure(token, {
        structureId: details.structureId,
        name: details.displayName,
        systemSlug: details.systemSlug,
      });
      setSavedNotice(res.saved ? "Saved to Dashboard" : "Removed from Dashboard");
    } catch {
      setSavedNotice("Unable to save right now");
    }
  };

  return (
    <aside
      aria-label="Selected muscle details"
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/95"
    >
      <div className="border-b border-border-subtle p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="accent">{details.region}</Badge>
          <Badge variant={isVerified ? "success" : "warning"}>
            {dbRecord
              ? "Database Synced"
              : details.verified
                ? "Reviewed Reference"
                : "Needs Verification"}
          </Badge>
          {details.fmaId && <Badge variant="neutral">{details.fmaId}</Badge>}
        </div>

        <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-primary">
          {dbRecord?.name || details.displayName}
        </h2>
        <p className="mt-1 font-mono text-xs text-text-secondary">
          ID: {details.structureId} · Mesh: {details.meshName}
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
              {isHidden ? "Show Muscle" : "Hide Muscle"}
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
            variant={panelTab === "myology" ? "primary" : "ghost"}
            onClick={() => setPanelTab("myology")}
          >
            Myology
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
            structureName={dbRecord?.name || details.displayName}
            bodySystem={details.systemSlug}
            anatomicalRegion={details.region}
          />
        </div>
      ) : (
        <div className="flex-1 space-y-4 overflow-y-auto p-5 text-sm">
          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Origin
            </h3>
            <p className="mt-1 leading-relaxed text-text-primary">{origin}</p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Insertion
            </h3>
            <p className="mt-1 leading-relaxed text-text-primary">{insertion}</p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Action
            </h3>
            <p className="mt-1 leading-relaxed text-text-secondary">{action}</p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Innervation
            </h3>
            <p className="mt-1 leading-relaxed text-text-secondary">{innervation}</p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Blood Supply
            </h3>
            <p className="mt-1 leading-relaxed text-text-secondary">{bloodSupply}</p>
          </section>

          <section className="rounded-xl border border-border-subtle bg-surface/60 p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-success">
              Clinical Relevance
            </h3>
            <p className="mt-1.5 leading-relaxed text-text-primary">
              {clinicalRelevance}
            </p>
          </section>

          {dbRecord && (
            <div className="pt-1">
              <Link
                href={`/structures/${dbRecord.structureId}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
              >
                Open Full Database Record →
              </Link>
            </div>
          )}

          {details.relatedStructures.length > 0 && (
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Related Muscles
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {details.relatedStructures.map((relId) => {
                  const relMeta = getMuscleMetaById(relId);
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
