"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  LoadingState,
} from "@/components/ui";
import { fetchSystemBySlug } from "@/lib/apiClient";

export function SystemDetailView({ slug }) {
  const [data, setData] = useState(null);
  const [regionFilter, setRegionFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchSystemBySlug(slug)
      .then((res) => {
        if (active) {
          setData(res);
          setError("");
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load anatomy system.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const filteredStructures = useMemo(() => {
    const items = data?.structures || [];
    if (!regionFilter) return items;
    return items.filter((s) => s.region === regionFilter);
  }, [data, regionFilter]);

  if (loading) {
    return (
      <Container className="py-12">
        <LoadingState title="Loading body system" description="Retrieving structures..." />
      </Container>
    );
  }

  if (error || !data?.system) {
    return (
      <Container className="py-12">
        <Card className="p-8 text-center">
          <p className="font-display text-xl font-semibold text-danger">
            {error || "Anatomy system not found"}
          </p>
          <div className="mt-5">
            <Button href="/systems" variant="secondary">
              Back to All Systems
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  const { system } = data;

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-text-secondary">
          <Link href="/systems" className="hover:text-accent">
            Body Systems
          </Link>
          <span>/</span>
          <span className="text-text-primary">{system.name}</span>
        </nav>

        <div className="rounded-3xl border border-border-subtle bg-bg-secondary/90 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">Body System</Badge>
                {system.assetConfig?.has3DModel && (
                  <Badge variant="success">3D Model Available</Badge>
                )}
              </div>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                {system.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-text-secondary">
                {system.description}
              </p>
              <p className="mt-3 text-sm text-text-primary">
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  Clinical Focus:{" "}
                </span>
                {system.clinicalFocus}
              </p>
            </div>

            {system.assetConfig?.viewerRoute && (
              <Button href={system.assetConfig.viewerRoute} size="lg">
                Open 3D Viewer
              </Button>
            )}
          </div>

          {system.regions?.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-5">
              <span className="mr-2 font-mono text-xs uppercase tracking-wider text-text-secondary">
                Filter Region:
              </span>
              <Button
                size="sm"
                variant={regionFilter === "" ? "primary" : "secondary"}
                onClick={() => setRegionFilter("")}
              >
                All ({data.structures.length})
              </Button>
              {system.regions.map((reg) => (
                <Button
                  key={reg}
                  size="sm"
                  variant={regionFilter === reg ? "primary" : "secondary"}
                  onClick={() => setRegionFilter(reg)}
                >
                  {reg}
                </Button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredStructures.map((item) => (
            <Card key={item.structureId} interactive className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent">{item.structureType}</Badge>
                  <Badge variant="neutral">{item.region}</Badge>
                </div>
                <CardTitle className="mt-3">{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{item.summary}</CardDescription>
              </CardContent>
              <CardFooter>
                <span className="font-mono text-xs text-text-secondary">
                  {item.structureId}
                </span>
                <Button href={`/structures/${item.structureId}`} size="sm" variant="outline">
                  View Structure
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
