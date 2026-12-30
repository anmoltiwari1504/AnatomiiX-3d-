"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  LoadingState,
} from "@/components/ui";
import { fetchStructureById, toggleSavedStructure, trackStructureView } from "@/lib/apiClient";
import { useAuthStore } from "@/stores/useAuthStore";

function DetailField({ label, value }) {
  if (!value) return null;
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-accent">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-text-primary">{value}</dd>
    </div>
  );
}

function DetailList({ label, items }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-accent">{label}</dt>
      <dd className="mt-2 space-y-1.5">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-2 text-sm text-text-secondary">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </div>
        ))}
      </dd>
    </div>
  );
}

export function StructureDetailView({ structureId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const token = useAuthStore((s) => s.token);
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    let active = true;
    fetchStructureById(structureId)
      .then((res) => {
        if (active) {
          setData(res);
          setError("");
          if (token && res?.structure) {
            trackStructureView(token, {
              structureId: res.structure.structureId,
              name: res.structure.name,
              systemSlug: res.structure.systemSlug,
            }).catch(() => {});
          }
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load structure.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [structureId, token]);

  const handleSaveStructure = async () => {
    if (!token || !data?.structure) {
      setSaveMessage("Sign in on Dashboard to save structures.");
      return;
    }
    try {
      const res = await toggleSavedStructure(token, {
        structureId: data.structure.structureId,
        name: data.structure.name,
        systemSlug: data.structure.systemSlug,
      });
      setSaveMessage(res.saved ? "Saved to your Dashboard." : "Removed from saved structures.");
    } catch {
      setSaveMessage("Unable to update saved status.");
    }
  };

  if (loading) {
    return (
      <Container className="py-12">
        <LoadingState title="Loading anatomical structure" description="Fetching clinical details..." />
      </Container>
    );
  }

  if (error || !data?.structure) {
    return (
      <Container className="py-12">
        <Card className="p-8 text-center">
          <p className="font-display text-xl font-semibold text-danger">
            {error || "Anatomy structure not found"}
          </p>
          <div className="mt-5">
            <Button href="/systems" variant="secondary">
              Browse Body Systems
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  const { structure, relationships } = data;

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-text-secondary">
          <Link href="/systems" className="hover:text-accent">
            Body Systems
          </Link>
          <span>/</span>
          <Link href={`/systems/${structure.systemSlug}`} className="capitalize hover:text-accent">
            {structure.systemSlug}
          </Link>
          <span>/</span>
          <span className="text-text-primary">{structure.name}</span>
        </nav>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Main Educational Content */}
          <div className="space-y-6 lg:col-span-8">
            <Card className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">{structure.structureType}</Badge>
                  <Badge variant="neutral">{structure.region}</Badge>
                  <Badge variant={structure.verificationStatus === "reviewed" ? "success" : "warning"}>
                    {structure.verificationStatus === "reviewed"
                      ? "Reviewed Reference"
                      : "Needs Review"}
                  </Badge>
                </div>
                <Button size="sm" variant="outline" onClick={handleSaveStructure}>
                  Save Structure
                </Button>
              </div>
              {saveMessage && (
                <p className="mt-2 font-mono text-xs text-accent">{saveMessage}</p>
              )}

              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                {structure.name}
              </h1>
              <p className="mt-1 font-mono text-xs text-text-secondary">
                Structure ID: {structure.structureId}
              </p>

              <p className="mt-5 text-base leading-relaxed text-text-secondary">
                {structure.description}
              </p>

              {structure.clinicalRelevance && (
                <div className="mt-6 rounded-xl border border-success/25 bg-success/5 p-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-success">
                    Clinical Relevance
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-primary">
                    {structure.clinicalRelevance}
                  </p>
                </div>
              )}
            </Card>

            {/* Type-Specific Anatomical Details */}
            {structure.boneDetails && (
              <Card>
                <CardHeader>
                  <CardTitle>Osteology Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <DetailField label="Location" value={structure.boneDetails.location} />
                    <DetailField label="Function" value={structure.boneDetails.function} />
                    <DetailList label="Landmarks" items={structure.boneDetails.landmarks} />
                    <DetailList label="Articulations" items={structure.boneDetails.articulations} />
                  </dl>
                </CardContent>
              </Card>
            )}

            {structure.muscleDetails && (
              <Card>
                <CardHeader>
                  <CardTitle>Myology Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <DetailField label="Origin" value={structure.muscleDetails.origin} />
                    <DetailField label="Insertion" value={structure.muscleDetails.insertion} />
                    <DetailField label="Action" value={structure.muscleDetails.action} />
                    <DetailField label="Innervation" value={structure.muscleDetails.innervation} />
                    <DetailField label="Blood Supply" value={structure.muscleDetails.bloodSupply} />
                  </dl>
                </CardContent>
              </Card>
            )}

            {structure.nerveDetails && (
              <Card>
                <CardHeader>
                  <CardTitle>Neuroanatomy Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <DetailField label="Root Values" value={structure.nerveDetails.rootValues} />
                    <DetailField label="Pathway" value={structure.nerveDetails.pathway} />
                    <DetailList label="Branches" items={structure.nerveDetails.branches} />
                    <DetailField label="Motor Function" value={structure.nerveDetails.motorFunction} />
                    <DetailField
                      label="Sensory Distribution"
                      value={structure.nerveDetails.sensoryDistribution}
                    />
                  </dl>
                </CardContent>
              </Card>
            )}

            {structure.organDetails && (
              <Card>
                <CardHeader>
                  <CardTitle>Visceral &amp; Organ Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-4">
                    <DetailField label="Location" value={structure.organDetails.location} />
                    <DetailList label="Parts" items={structure.organDetails.parts} />
                    <DetailList label="Functions" items={structure.organDetails.functions} />
                    <DetailField label="Blood Supply" value={structure.organDetails.bloodSupply} />
                  </dl>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar: 3D Mapping, Relationships, Sources */}
          <div className="space-y-6 lg:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">3D Asset Mapping</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {structure.assetMapping?.has3DAsset ? (
                  <>
                    <p className="text-text-secondary">
                      Mapped to mesh{" "}
                      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-accent">
                        {structure.assetMapping.meshName}
                      </code>
                    </p>
                    <Button href="/viewer" className="w-full" size="sm">
                      Inspect in 3D Skeleton Viewer
                    </Button>
                  </>
                ) : (
                  <p className="text-text-secondary">
                    3D mesh asset not yet mapped for this system. Educational reference is
                    available.
                  </p>
                )}
              </CardContent>
            </Card>

            {(relationships?.parent || (relationships?.children?.length ?? 0) > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Anatomical Hierarchy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relationships.parent && (
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                        Parent Structure
                      </p>
                      <Link
                        href={`/structures/${relationships.parent.structureId}`}
                        className="mt-1.5 block rounded-xl border border-border-subtle bg-bg-primary/70 px-3.5 py-2.5 text-sm font-medium text-text-primary hover:border-accent/50 hover:text-accent"
                      >
                        {relationships.parent.name}
                      </Link>
                    </div>
                  )}

                  {relationships.children?.length > 0 && (
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                        Child Structures
                      </p>
                      <div className="mt-1.5 space-y-2">
                        {relationships.children.map((child) => (
                          <Link
                            key={child.structureId}
                            href={`/structures/${child.structureId}`}
                            className="block rounded-xl border border-border-subtle bg-bg-primary/70 px-3.5 py-2.5 text-sm font-medium text-text-primary hover:border-accent/50 hover:text-accent"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {relationships?.related?.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Related Structures</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {relationships.related.map((rel) => (
                    <Link
                      key={rel.structureId}
                      href={`/structures/${rel.structureId}`}
                      className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/70 px-3.5 py-2.5 text-sm transition-colors hover:border-accent/50"
                    >
                      <span className="font-medium text-text-primary">{rel.name}</span>
                      <Badge variant="neutral">{rel.structureType}</Badge>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}

            {structure.sources?.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Educational Sources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs text-text-secondary">
                  {structure.sources.map((src) => (
                    <div key={src.title} className="rounded-lg bg-bg-primary/60 p-3">
                      <p className="font-medium text-text-primary">{src.title}</p>
                      <p className="mt-0.5">{src.reference}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-accent">
                        {src.license}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
