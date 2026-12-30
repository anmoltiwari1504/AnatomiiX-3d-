import { Badge } from "@/components/ui";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-bg-secondary/95 p-5 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              Anatomical Schematic
            </span>
          </div>
          <Badge variant="secondary">10 Systems</Badge>
        </div>

        <div className="relative my-5 flex items-center justify-center rounded-2xl border border-border-subtle bg-bg-primary/90 p-6 anatomix-grid-bg">
          <svg
            viewBox="0 0 260 300"
            className="h-64 w-full max-w-[240px] text-accent sm:h-72"
            fill="none"
            aria-label="Stylized anatomical axial skeleton schematic"
          >
            {/* Axis & planes */}
            <line
              x1="130"
              y1="14"
              x2="130"
              y2="286"
              stroke="rgba(56, 189, 248, 0.25)"
              strokeDasharray="4 4"
            />
            <ellipse
              cx="130"
              cy="150"
              rx="92"
              ry="26"
              stroke="rgba(129, 140, 248, 0.22)"
              strokeDasharray="3 4"
            />

            {/* Cranium */}
            <circle
              cx="130"
              cy="46"
              r="22"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="rgba(56, 189, 248, 0.08)"
            />
            <path
              d="M118 64v12c0 4 5 7 12 7s12-3 12-7V64"
              stroke="currentColor"
              strokeWidth="1.6"
            />

            {/* Clavicles & Shoulder girdle */}
            <path
              d="M78 96c18-8 36-10 52-8 16-2 34 0 52 8"
              stroke="#818CF8"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Thoracic ribcage schematic */}
            <path
              d="M94 106c12 4 24 5 36 5s24-1 36-5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M88 122c14 5 28 6 42 6s28-1 42-6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M92 138c13 5 25 6 38 6s25-1 38-6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M100 154c10 4 20 5 30 5s20-1 30-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Vertebral column */}
            <line
              x1="130"
              y1="82"
              x2="130"
              y2="194"
              stroke="#F8FAFC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Pelvis schematic */}
            <path
              d="M92 192c4 18 18 28 38 28s34-10 38-28c-12-4-25-6-38-6s-26 2-38 6Z"
              stroke="#34D399"
              strokeWidth="1.8"
              fill="rgba(52, 211, 153, 0.08)"
            />

            {/* Upper limbs */}
            <path
              d="M78 96L64 152L58 202"
              stroke="rgba(248, 250, 252, 0.65)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M182 96L196 152L202 202"
              stroke="rgba(248, 250, 252, 0.65)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Lower limbs */}
            <path
              d="M104 218L98 260L95 286"
              stroke="rgba(248, 250, 252, 0.65)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M156 218L162 260L165 286"
              stroke="rgba(248, 250, 252, 0.65)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Highlight nodes */}
            <circle cx="130" cy="46" r="4" fill="#38BDF8" />
            <circle cx="78" cy="96" r="4" fill="#818CF8" />
            <circle cx="130" cy="204" r="4" fill="#34D399" />
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 text-left">
          <div className="rounded-xl border border-border-subtle bg-surface/70 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              Planes
            </p>
            <p className="mt-1 text-xs font-semibold text-text-primary">
              Sagittal · Coronal
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface/70 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              Mapping
            </p>
            <p className="mt-1 text-xs font-semibold text-accent">Structure ID</p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface/70 p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              AI Modes
            </p>
            <p className="mt-1 text-xs font-semibold text-success">Context-Aware</p>
          </div>
        </div>
      </div>
    </div>
  );
}
