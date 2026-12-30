"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  LoadingState,
} from "@/components/ui";
import {
  ANATOMICAL_PLANES,
  BIOMECHANICS_CONCEPTS,
  CLINICAL_CASES,
  JOINT_MODULES,
  MOVEMENT_CATEGORIES,
  POSTURE_CHECKLIST,
} from "./biomechanicsData";
import { computeJointKinematics } from "./kinematicsEngine";

const BiomechanicsCanvas = dynamic(
  () =>
    import("@/components/3d/BiomechanicsCanvas").then(
      (mod) => mod.BiomechanicsCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <LoadingState
        className="h-full border-0 bg-bg-primary"
        title="Initializing Kinematic Schematic"
        description="Loading 3D joint plane and vector visualization..."
      />
    ),
  }
);

const TABS = [
  { id: "joints", label: "Joints & ROM" },
  { id: "movements", label: "8 Movement Categories" },
  { id: "planes", label: "Planes & Posture" },
  { id: "concepts", label: "Biomechanics" },
  { id: "cases", label: "Clinical Cases" },
];

export function BiomechanicsLab() {
  const [activeTab, setActiveTab] = useState("joints");
  const [selectedJointId, setSelectedJointId] = useState(JOINT_MODULES[0].id);
  const [angleDeg, setAngleDeg] = useState(45);
  const [isPlaying, setIsPlaying] = useState(false);
  const [caseAnswers, setCaseAnswers] = useState({});

  const activeJoint = useMemo(
    () => JOINT_MODULES.find((j) => j.id === selectedJointId) || JOINT_MODULES[0],
    [selectedJointId]
  );

  const clampedAngle = Math.max(
    activeJoint.minAngleDeg,
    Math.min(activeJoint.maxAngleDeg, angleDeg)
  );

  useEffect(() => {
    if (!isPlaying) return undefined;
    let direction = 1;
    const interval = setInterval(() => {
      setAngleDeg((prev) => {
        const next = prev + direction * 2;
        if (next >= activeJoint.maxAngleDeg) {
          direction = -1;
          return activeJoint.maxAngleDeg;
        }
        if (next <= activeJoint.minAngleDeg) {
          direction = 1;
          return activeJoint.minAngleDeg;
        }
        return next;
      });
    }, 35);

    return () => clearInterval(interval);
  }, [isPlaying, activeJoint]);

  const kinematics = useMemo(
    () =>
      computeJointKinematics({
        angleDeg: clampedAngle,
        axisVector: activeJoint.axisVector,
        originPoint: activeJoint.originPoint,
        insertionOffset: activeJoint.insertionOffset,
      }),
    [clampedAngle, activeJoint]
  );

  const isContracting = clampedAngle > (activeJoint.minAngleDeg + activeJoint.maxAngleDeg) / 2;

  return (
    <div className="py-10 sm:py-14">
      <Container>
        {/* Header & Educational Safety Banner */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="accent">Phase 4 · Physiotherapy &amp; Kinesiology</Badge>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              Physiotherapy &amp; Biomechanics Lab
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Interactive kinematic schematics for joint range of motion, anatomical
              planes, agonist-antagonist muscle actions, and clinical reasoning.
            </p>
          </div>

          <div className="rounded-xl border border-warning/30 bg-warning/10 px-4 py-2.5 text-xs text-warning lg:max-w-sm">
            <strong>Educational Notice:</strong> Designed for anatomy and biomechanics
            learning only — not for clinical diagnosis or personalized treatment.
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Biomechanics learning modules"
          className="mt-8 flex flex-wrap gap-2 border-b border-border-subtle pb-4"
        >
          {TABS.map((tab) => (
            <Button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              size="sm"
              variant={activeTab === tab.id ? "primary" : "secondary"}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* TAB 1: Joints & ROM */}
        {activeTab === "joints" && (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                {JOINT_MODULES.map((joint) => (
                  <Button
                    key={joint.id}
                    size="sm"
                    variant={joint.id === activeJoint.id ? "primary" : "outline"}
                    onClick={() => {
                      setSelectedJointId(joint.id);
                      setIsPlaying(false);
                      setAngleDeg(
                        Math.round((joint.minAngleDeg + joint.maxAngleDeg) / 2)
                      );
                    }}
                  >
                    {joint.movementLabel}
                  </Button>
                ))}
              </div>

              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-4 py-3">
                  <div>
                    <p className="font-display text-sm font-semibold text-text-primary">
                      {activeJoint.jointName} — Kinematic Schematic
                    </p>
                    <p className="text-xs text-text-secondary">
                      Simplified vector &amp; plane demonstration (not a full rigged skeleton)
                    </p>
                  </div>
                  <Badge variant={isContracting ? "success" : "warning"}>
                    {isContracting ? "Agonist Shortening" : "Agonist Lengthened"}
                  </Badge>
                </div>

                <div className="h-[380px] w-full bg-bg-primary sm:h-[420px]">
                  <BiomechanicsCanvas
                    moduleConfig={activeJoint}
                    angleDeg={clampedAngle}
                    isContracting={isContracting}
                  />
                </div>

                {/* ROM Slider & Controls */}
                <div className="border-t border-border-subtle p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label
                      htmlFor="rom-slider"
                      className="font-mono text-xs uppercase tracking-wider text-text-secondary"
                    >
                      Joint Angle:{" "}
                      <span className="text-base font-semibold text-accent">
                        {clampedAngle}°
                      </span>
                    </label>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setIsPlaying((p) => !p)}
                      >
                        {isPlaying ? "Pause Sweep" : "Animate ROM"}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setIsPlaying(false);
                          setAngleDeg(activeJoint.minAngleDeg);
                        }}
                      >
                        Reset ({activeJoint.minAngleDeg}°)
                      </Button>
                    </div>
                  </div>
                  <input
                    id="rom-slider"
                    type="range"
                    min={activeJoint.minAngleDeg}
                    max={activeJoint.maxAngleDeg}
                    value={clampedAngle}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setAngleDeg(Number(e.target.value));
                    }}
                    className="mt-3 w-full accent-accent cursor-pointer"
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
                    <span>
                      Legend: <span className="text-accent-secondary">● Origin</span> ·{" "}
                      <span className="text-success">● Insertion</span> ·{" "}
                      <span>Line of Pull ({kinematics.muscleLineLength} units)</span>
                    </span>
                    <span className="font-mono">
                      Range: {activeJoint.minAngleDeg}°–{activeJoint.maxAngleDeg}°
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Joint Clinical Details */}
            <div className="space-y-4 lg:col-span-5">
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="accent">{activeJoint.plane} Plane</Badge>
                    <Badge variant="secondary">{activeJoint.axis} Axis</Badge>
                  </div>
                  <CardTitle className="mt-3">{activeJoint.jointName}</CardTitle>
                  <CardDescription>{activeJoint.articulation}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">
                      Normal Range of Motion
                    </p>
                    <p className="mt-1 text-text-primary">{activeJoint.normalRom}</p>
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-success">
                      Primary Agonists (Prime Movers)
                    </p>
                    <p className="mt-1 text-text-secondary">{activeJoint.agonist}</p>
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-warning">
                      Antagonists (Eccentric Control)
                    </p>
                    <p className="mt-1 text-text-secondary">{activeJoint.antagonist}</p>
                  </div>

                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-secondary">
                      Key Stabilizers
                    </p>
                    <p className="mt-1 text-text-secondary">{activeJoint.stabilizers}</p>
                  </div>

                  <div className="border-t border-border-subtle pt-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Linked Anatomy Records
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeJoint.linkedStructures.map((id) => (
                        <Link
                          key={id}
                          href={`/structures/${id}`}
                          className="rounded-lg border border-border-subtle bg-bg-primary/80 px-2.5 py-1 font-mono text-xs text-accent hover:border-accent"
                        >
                          {id}
                        </Link>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: 8 Movement Categories */}
        {activeTab === "movements" && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {MOVEMENT_CATEGORIES.map((move) => (
              <Card key={move.id} interactive className="flex flex-col">
                <CardHeader>
                  <Badge variant="accent">{move.plane}</Badge>
                  <CardTitle className="mt-3">{move.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-3 text-sm">
                  <p className="leading-relaxed text-text-secondary">{move.definition}</p>
                  <div className="rounded-xl bg-bg-primary/70 p-3 text-xs">
                    <p className="font-mono text-accent">Axis: {move.axis}</p>
                    <p className="mt-1 text-text-primary">{move.example}</p>
                    <p className="mt-1 font-mono text-text-secondary">{move.romExample}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* TAB 3: Planes & Anatomical Posture */}
        {activeTab === "planes" && (
          <div className="mt-8 space-y-8">
            <div className="grid gap-6 md:grid-cols-3">
              {ANATOMICAL_PLANES.map((plane) => (
                <Card key={plane.name} interactive>
                  <CardHeader>
                    <Badge variant="secondary">Cardinal Plane</Badge>
                    <CardTitle className="mt-3">{plane.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <p className="text-text-secondary">{plane.divides}</p>
                    <p className="text-xs text-text-primary">
                      <span className="font-mono text-accent">Axis: </span>
                      {plane.axis}
                    </p>
                    <p className="text-xs text-text-primary">
                      <span className="font-mono text-success">Movements: </span>
                      {plane.movements}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <Badge variant="accent">Baseline Reference</Badge>
                <CardTitle className="mt-2">Standard Anatomical Position</CardTitle>
                <CardDescription>
                  All directional terms (anterior/posterior, medial/lateral, pronation/supination)
                  are defined relative to this standardized posture:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {POSTURE_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-bg-primary/60 p-3.5 text-sm text-text-primary"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-success" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {/* TAB 4: Biomechanics Concepts */}
        {activeTab === "concepts" && (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {BIOMECHANICS_CONCEPTS.map((concept) => (
              <Card key={concept.title} interactive>
                <CardHeader>
                  <Badge variant="accent">Kinesiology Principle</Badge>
                  <CardTitle className="mt-3">{concept.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {concept.summary}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* TAB 5: Clinical Case Scenarios */}
        {activeTab === "cases" && (
          <div className="mt-8 space-y-6">
            {CLINICAL_CASES.map((item) => {
              const selectedIdx = caseAnswers[item.id];
              const answered = selectedIdx !== undefined;
              const isCorrect = selectedIdx === item.correctIndex;

              return (
                <Card key={item.id}>
                  <CardHeader>
                    <Badge variant="secondary">Clinical Reasoning Scenario</Badge>
                    <CardTitle className="mt-2">{item.title}</CardTitle>
                    <CardDescription>{item.presentation}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm font-medium text-text-primary">
                      {item.question}
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {item.options.map((opt, idx) => {
                        const isPicked = selectedIdx === idx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setCaseAnswers((prev) => ({ ...prev, [item.id]: idx }))
                            }
                            className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                              isPicked
                                ? idx === item.correctIndex
                                  ? "border-success bg-success/10 text-text-primary"
                                  : "border-danger bg-danger/10 text-text-primary"
                                : "border-border-subtle bg-bg-primary/70 text-text-secondary hover:border-accent/50 hover:text-text-primary"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div
                        className={`rounded-xl border p-4 text-sm ${
                          isCorrect
                            ? "border-success/30 bg-success/5 text-text-primary"
                            : "border-warning/30 bg-warning/5 text-text-primary"
                        }`}
                      >
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider">
                          {isCorrect ? "Correct Reasoning" : "Review Concept"}
                        </p>
                        <p className="mt-1 text-text-secondary">{item.explanation}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
}
