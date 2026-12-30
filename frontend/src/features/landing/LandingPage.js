"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AppShell, Container, Section } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Modal,
} from "@/components/ui";
import { HeroVisual } from "./HeroVisual";
import {
  AI_TUTOR_MODES,
  BODY_SYSTEMS,
  CURRICULUM_MODULES,
  LEARNING_FEATURES,
  STUDENT_BENEFITS,
} from "./landingData";

gsap.registerPlugin(ScrollTrigger);

export function LandingPage() {
  const rootRef = useRef(null);
  const [roadmapOpen, setRoadmapOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-reveal-item]");
        if (!items.length) return;

        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <AppShell onOpenRoadmap={() => setRoadmapOpen(true)}>
      <div ref={rootRef} className="relative">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-border-subtle anatomix-radial-glow">
          <Container className="py-16 sm:py-24 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div data-hero-stagger>
                  <Badge variant="accent">
                    Built for BPT, Physiotherapy, Nursing &amp; Medical Students
                  </Badge>
                </div>

                <h1
                  data-hero-stagger
                  className="mt-6 font-display text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.08]"
                >
                  Explore the Human Body.{" "}
                  <span className="text-accent">Understand Every Structure.</span>
                </h1>

                <p
                  data-hero-stagger
                  className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
                >
                  AnatomiX 3D unites spatial 3D anatomy exploration, physiotherapy
                  biomechanics, structured educational reference, and a context-aware
                  Gemini AI tutor inside one focused dark-mode learning environment.
                </p>

                <div
                  data-hero-stagger
                  className="mt-8 flex flex-wrap items-center gap-3.5"
                >
                  <Button href="/viewer" size="lg">
                    Open 3D Skeleton Viewer
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => setRoadmapOpen(true)}
                  >
                    View Platform Scope
                  </Button>
                </div>

                <dl
                  data-hero-stagger
                  className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-border-subtle pt-6"
                >
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Systems
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-text-primary">
                      10
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Tutor Modes
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-text-primary">
                      4
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                      Focus
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold text-accent">
                      Clinical 3D
                    </dd>
                  </div>
                </dl>
              </div>

              <div data-hero-stagger className="lg:col-span-5">
                <HeroVisual />
              </div>
            </div>
          </Container>
        </section>

        {/* 2. Platform Introduction */}
        <Section
          id="platform"
          eyebrow="Platform Architecture"
          title="Designed for spatial clarity, not passive memorization"
          description="Traditional atlases flatten three-dimensional relationships into static diagrams. AnatomiX 3D pairs structured anatomical data with interactive exploration and exam-oriented reinforcement."
        >
          <div data-reveal-group className="grid gap-6 md:grid-cols-3">
            <Card data-reveal-item interactive>
              <CardHeader>
                <Badge variant="accent">01 · Spatial Context</Badge>
                <CardTitle className="mt-3">Structure-to-Knowledge Mapping</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Every anatomical mesh maps to a permanent structure ID, linking 3D
                  geometry directly to verified landmarks, articulations, and clinical
                  notes.
                </CardDescription>
              </CardContent>
            </Card>

            <Card data-reveal-item interactive>
              <CardHeader>
                <Badge variant="secondary">02 · Physiotherapy Depth</Badge>
                <CardTitle className="mt-3">Biomechanics &amp; Kinesiology</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Dedicated learning modules for joint planes, range of motion, origin
                  and insertion relationships, and functional muscle actions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card data-reveal-item interactive>
              <CardHeader>
                <Badge variant="success">03 · Active Recall</Badge>
                <CardTitle className="mt-3">AI Tutor &amp; Exam Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Move seamlessly from inspecting a structure to asking targeted
                  questions, reviewing flashcards, and testing recall with timed quizzes.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 3. Explore Human Body Systems */}
        <Section
          id="systems"
          className="border-y border-border-subtle bg-bg-secondary/40"
          eyebrow="Curriculum Coverage"
          title="Explore all 10 human body systems"
          description="Modular system architecture designed to scale from skeletal osteology to neurovascular pathways and visceral anatomy."
        >
          <div
            data-reveal-group
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {BODY_SYSTEMS.map((system, index) => (
              <Card key={system.id} data-reveal-item interactive className="flex flex-col">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Badge variant={index === 0 ? "accent" : "neutral"}>
                      {system.tag}
                    </Badge>
                  </div>
                  <CardTitle className="mt-3 text-base">{system.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pt-1">
                  <CardDescription className="text-xs leading-relaxed">
                    {system.focus}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* 4. 3D Learning Experience Preview */}
        <Section
          id="viewer-preview"
          eyebrow="3D Workspace Preview"
          title="Built for precision inspection in the browser"
          description="Powered by Three.js, React Three Fiber, and Drei, the upcoming 3D Skeleton Viewer brings cadaveric-style isolation and camera presets directly to your study workflow."
        >
          <div
            data-reveal-group
            className="grid items-stretch gap-6 lg:grid-cols-12"
          >
            <Card data-reveal-item className="lg:col-span-7 overflow-hidden">
              <CardHeader className="border-b border-border-subtle pb-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <CardTitle>Interactive Viewport Blueprint</CardTitle>
                    <CardDescription>
                      Scheduled for Phase 2 with verified open-source skeleton assets
                    </CardDescription>
                  </div>
                  <Badge variant="warning">Phase 2 Milestone</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Orbit, zoom, pan, and reset camera",
                    "Front, back, left, and right presets",
                    "Raycasting bone selection & hover states",
                    "Hide, show, and isolate selected bones",
                    "Fullscreen study mode & responsive panels",
                    "Proper WebGL geometry & material cleanup",
                  ].map((capability) => (
                    <div
                      key={capability}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface/60 px-3.5 py-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent"
                      />
                      <span className="text-sm text-text-primary">{capability}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card data-reveal-item className="lg:col-span-5 flex flex-col justify-between">
              <CardHeader>
                <Badge variant="accent">Structure Inspector</Badge>
                <CardTitle className="mt-3">Clinical Reference Panel</CardTitle>
                <CardDescription>
                  Selecting any structure reveals a consistent, structured educational
                  profile:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm text-text-secondary">
                  {[
                    "Anatomical name & regional location",
                    "Functional role & key bony landmarks",
                    "Joint articulations & related structures",
                    "Clinical & physiotherapy relevance",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg bg-bg-primary/60 px-3 py-2 text-text-primary"
                    >
                      <span className="font-mono text-xs text-accent">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* 5. AI Anatomy Tutor Introduction */}
        <Section
          id="ai-tutor"
          className="border-y border-border-subtle bg-bg-secondary/40"
          eyebrow="Context-Aware AI"
          title="An AI Anatomy Tutor grounded in your selected structure"
          description="Integrated securely through the Express backend with Gemini, the tutor adapts explanations to your academic level and study objective without exposing keys or fabricating references."
        >
          <div data-reveal-group className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AI_TUTOR_MODES.map((mode) => (
              <Card key={mode.title} data-reveal-item interactive>
                <CardHeader>
                  <Badge variant="secondary">Tutor Mode</Badge>
                  <CardTitle className="mt-3 text-base">{mode.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{mode.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* 6. Learning Features */}
        <Section
          id="features"
          eyebrow="Complete Study Suite"
          title="Everything needed from first-year osteology to clinical postings"
        >
          <div data-reveal-group className="grid gap-6 md:grid-cols-2">
            {LEARNING_FEATURES.map((feature) => (
              <Card key={feature.title} data-reveal-item interactive>
                <CardHeader>
                  <Badge variant="accent">{feature.badge}</Badge>
                  <CardTitle className="mt-3">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* 7. Student Benefits */}
        <Section
          id="benefits"
          className="border-y border-border-subtle bg-bg-secondary/40"
          eyebrow="Who It Serves"
          title="Tailored to healthcare and rehabilitation curricula"
        >
          <div data-reveal-group className="grid gap-6 lg:grid-cols-3">
            {STUDENT_BENEFITS.map((group) => (
              <Card key={group.cohort} data-reveal-item interactive>
                <CardHeader>
                  <CardTitle>{group.cohort}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* 8. Call to Action */}
        <Section id="cta" align="center">
          <div
            data-reveal-group
            className="mx-auto max-w-3xl rounded-3xl border border-border-accent bg-surface/60 px-6 py-12 text-center shadow-2xl sm:px-12"
          >
            <div data-reveal-item>
              <Badge variant="accent">AnatomiX 3D · Foundation Ready</Badge>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                Ready for the 3D Skeleton Viewer &amp; Systems Database
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
                Phase 1 establishes the dark medical design system, responsive shell,
                and reusable UI primitives. Next up: real interactive 3D osteology in
                Phase 2.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Button size="lg" onClick={() => setRoadmapOpen(true)}>
                  Inspect Build Roadmap
                </Button>
                <Button href="#platform" variant="outline" size="lg">
                  Back to Top
                </Button>
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Curriculum Scope Modal */}
      <Modal
        isOpen={roadmapOpen}
        onClose={() => setRoadmapOpen(false)}
        title="AnatomiX 3D Platform Scope"
        description="Phased architecture from core 3D osteology to AI-assisted clinical revision."
        footer={
          <Button variant="secondary" onClick={() => setRoadmapOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="space-y-3">
          {CURRICULUM_MODULES.map((item) => (
            <div
              key={item.phase}
              className="flex items-center justify-between gap-4 rounded-xl border border-border-subtle bg-bg-primary/70 px-4 py-3"
            >
              <div>
                <p className="font-mono text-xs text-accent">{item.phase}</p>
                <p className="mt-0.5 text-sm font-medium text-text-primary">
                  {item.name}
                </p>
              </div>
              <Badge variant={item.status === "Active" ? "success" : "neutral"}>
                {item.status}
              </Badge>
            </div>
          ))}
        </div>
      </Modal>
    </AppShell>
  );
}
