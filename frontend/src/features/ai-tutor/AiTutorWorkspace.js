"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/layout";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { fetchStructures } from "@/lib/apiClient";
import { AiTutorPanel } from "./AiTutorPanel";

export function AiTutorWorkspace() {
  const [structures, setStructures] = useState([]);
  const [selectedId, setSelectedId] = useState("skel-right-femur");

  useEffect(() => {
    let active = true;
    fetchStructures()
      .then((res) => {
        if (active && Array.isArray(res.items)) {
          setStructures(res.items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const selectedStructure = structures.find((s) => s.structureId === selectedId);

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-8">
          <Badge variant="secondary">Phase 5 · Gemini AI Anatomy Tutor</Badge>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
            Context-Aware AI Anatomy Tutor
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Select an anatomical structure to ground the tutor in reviewed educational
            context, switch between 4 study modes, and generate practice questions or
            revision notes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Structure Context</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <label
                  htmlFor="tutor-structure-select"
                  className="block font-mono text-xs uppercase tracking-wider text-text-secondary"
                >
                  Select Structure
                </label>
                <select
                  id="tutor-structure-select"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
                >
                  <option value="">General Anatomy (No specific structure)</option>
                  {structures.map((item) => (
                    <option key={item.structureId} value={item.structureId}>
                      {item.name} ({item.systemSlug})
                    </option>
                  ))}
                </select>

                {selectedStructure && (
                  <div className="rounded-xl border border-border-subtle bg-bg-primary/70 p-3.5 text-xs">
                    <p className="font-mono text-accent">{selectedStructure.structureId}</p>
                    <p className="mt-1 font-medium text-text-primary">
                      {selectedStructure.name}
                    </p>
                    <p className="mt-1 text-text-secondary">
                      {selectedStructure.summary}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="h-[620px] lg:col-span-8">
            <AiTutorPanel
              structureId={selectedStructure ? selectedStructure.structureId : null}
              structureName={selectedStructure ? selectedStructure.name : ""}
              bodySystem={selectedStructure ? selectedStructure.systemSlug : ""}
              anatomicalRegion={selectedStructure ? selectedStructure.region : ""}
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
