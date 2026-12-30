import Link from "next/link";
import { Container } from "./Container";

const FOOTER_LINKS = {
  platform: [
    { label: "Platform Overview", href: "#platform" },
    { label: "Body Systems", href: "#systems" },
    { label: "3D Viewer Preview", href: "#viewer-preview" },
    { label: "AI Anatomy Tutor", href: "#ai-tutor" },
  ],
  learning: [
    { label: "Biomechanics Lab", href: "#features" },
    { label: "Quizzes & Flashcards", href: "#features" },
    { label: "For BPT & Medical", href: "#benefits" },
    { label: "Get Started", href: "#cta" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/70 py-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/35 bg-surface text-accent">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v18m0-15c2.75 0 5 1.8 5 4.2 0 1.9-1.35 3.3-3.15 3.9M12 6c-2.75 0-5 1.8-5 4.2 0 1.9 1.35 3.3 3.15 3.9M8.5 17.5h7"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold text-text-primary">
                AnatomiX <span className="text-accent">3D</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
              Explore the Human Body. Understand Every Structure. Built for BPT,
              physiotherapy, nursing, and medical students seeking spatial clarity and
              clinical depth.
            </p>
            <p className="mt-4 font-mono text-xs text-text-secondary/80">
              Educational reference platform — not intended for medical diagnosis or treatment.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-primary">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.platform.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-text-secondary transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-primary">
              Learning
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.learning.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-text-secondary transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>© 2026 AnatomiX 3D. All rights reserved.</p>
          <p className="font-mono">Phase 1 · Frontend Foundation</p>
        </div>
      </Container>
    </footer>
  );
}
