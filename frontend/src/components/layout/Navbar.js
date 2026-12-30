"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui";
import { Container } from "./Container";

const NAV_LINKS = [
  { label: "3D Viewer", href: "/viewer", isRoute: true },
  { label: "Body Systems", href: "/systems", isRoute: true },
  { label: "Biomechanics", href: "/biomechanics", isRoute: true },
  { label: "AI Tutor", href: "/ai-tutor", isRoute: true },
  { label: "Study", href: "/study", isRoute: true },
  { label: "Dashboard", href: "/dashboard", isRoute: true },
];

export function Navbar({ onOpenRoadmap }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 sm:h-18">
          <Link
            href="/"
            className="flex items-center gap-3 text-text-primary transition-opacity hover:opacity-90"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/35 bg-surface text-accent shadow-[0_0_20px_-6px_rgba(56,189,248,0.6)]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v18m0-15c2.75 0 5 1.8 5 4.2 0 1.9-1.35 3.3-3.15 3.9M12 6c-2.75 0-5 1.8-5 4.2 0 1.9 1.35 3.3 3.15 3.9M8.5 17.5h7"
                />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="font-display text-base font-semibold tracking-tight sm:text-lg">
                AnatomiX <span className="text-accent">3D</span>
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-text-secondary sm:block">
                Medical Learning Studio
              </span>
            </div>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-accent transition-colors hover:bg-surface/60"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface/60 hover:text-text-primary"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {onOpenRoadmap && (
              <Button variant="ghost" size="sm" onClick={onOpenRoadmap}>
                Curriculum Scope
              </Button>
            )}
            <Button href="/viewer" size="sm">
              Launch 3D Viewer
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary text-text-primary transition-colors hover:border-border-accent lg:hidden cursor-pointer"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-border-subtle py-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) =>
                item.isRoute ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-border-subtle pt-4">
              {onOpenRoadmap && (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRoadmap();
                  }}
                >
                  Curriculum Scope
                </Button>
              )}
              <Button href="#cta" size="md" onClick={() => setMobileOpen(false)}>
                Start Exploring
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
