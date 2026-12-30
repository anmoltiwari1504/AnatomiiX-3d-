"use client";

import { useEffect, useState } from "react";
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
import { fetchStructures, fetchSystems } from "@/lib/apiClient";

export function SystemsExplorer() {
  const [systems, setSystems] = useState([]);
  const [structures, setStructures] = useState([]);
  const [filters, setFilters] = useState({ regions: [], types: [] });

  const [query, setQuery] = useState("");
  const [selectedSystem, setSelectedSystem] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchSystems()
      .then((res) => {
        if (active) setSystems(res.items || []);
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load anatomy systems.");
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      setError("");
      fetchStructures({
        q: query,
        system: selectedSystem,
        region: selectedRegion,
        type: selectedType,
      })
        .then((res) => {
          if (!active) return;
          setStructures(res.items || []);
          if (res.availableFilters) {
            setFilters(res.availableFilters);
          }
        })
        .catch((err) => {
          if (!active) return;
          setError(
            err.message ||
              "Unable to reach the AnatomiX 3D backend API. Ensure the backend server is running."
          );
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, selectedSystem, selectedRegion, selectedType]);

  const clearFilters = () => {
    setQuery("");
    setSelectedSystem("");
    setSelectedRegion("");
    setSelectedType("");
  };

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Badge variant="accent">Phase 3 · Educational Database</Badge>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
              Human Body Systems &amp; Structures
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
              Browse all 10 modular body systems, filter structures by anatomical region
              or type, and inspect verified clinical references.
            </p>
          </div>
          <Button href="/viewer" variant="secondary">
            Open 3D Skeleton Viewer
          </Button>
        </div>

        {/* 10 Body Systems Grid */}
        <section aria-label="Body systems" className="mt-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Browse by System
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {systems.map((sys) => (
              <Link key={sys.slug} href={`/systems/${sys.slug}`} className="group block">
                <Card interactive className="flex h-full flex-col">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={sys.assetConfig?.has3DModel ? "accent" : "neutral"}>
                        {sys.assetConfig?.has3DModel ? "3D Ready" : "Reference"}
                      </Badge>
                      <span className="font-mono text-xs text-text-secondary">
                        {sys.structureCount} items
                      </span>
                    </div>
                    <CardTitle className="mt-3 text-base group-hover:text-accent transition-colors">
                      {sys.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pt-1">
                    <CardDescription className="line-clamp-3 text-xs">
                      {sys.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Search & Filters */}
        <section
          aria-label="Search and filter anatomy structures"
          className="mt-14 rounded-2xl border border-border-subtle bg-bg-secondary/90 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="flex-1">
              <label htmlFor="anatomy-search" className="sr-only">
                Search anatomy structures
              </label>
              <input
                id="anatomy-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search structures (e.g., femur, brachial plexus, diaphragm, kidney)..."
                className="h-11 w-full rounded-xl border border-border-subtle bg-bg-primary px-4 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-auto">
              <select
                aria-label="Filter by body system"
                value={selectedSystem}
                onChange={(e) => setSelectedSystem(e.target.value)}
                className="h-11 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="">All Systems</option>
                {systems.map((sys) => (
                  <option key={sys.slug} value={sys.slug}>
                    {sys.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by anatomical region"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="h-11 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="">All Regions</option>
                {filters.regions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by structure type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="h-11 rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="">All Types</option>
                {filters.types.map((t) => (
                  <option key={t} value={t}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {(query || selectedSystem || selectedRegion || selectedType) && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear
              </Button>
            )}
          </div>
        </section>

        {/* Results */}
        <section className="mt-8">
          {error ? (
            <Card className="border-danger/30 p-6 text-center">
              <p className="font-display text-base font-semibold text-danger">
                Backend Connection Issue
              </p>
              <p className="mt-1.5 text-sm text-text-secondary">{error}</p>
            </Card>
          ) : loading ? (
            <LoadingState
              title="Loading anatomy database"
              description="Fetching structured educational records..."
            />
          ) : structures.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="font-display text-lg font-semibold text-text-primary">
                No matching structures found
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                Try clearing a filter or searching by another anatomical term.
              </p>
            </Card>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {structures.map((item) => (
                <Card key={item.structureId} interactive className="flex flex-col">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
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
                      {item.systemSlug}
                    </span>
                    <Button href={`/structures/${item.structureId}`} size="sm" variant="outline">
                      Inspect Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}
