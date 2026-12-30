const BADGE_VARIANTS = {
  accent: "bg-accent/10 text-accent border-accent/25",
  secondary: "bg-accent-secondary/10 text-accent-secondary border-accent-secondary/25",
  success: "bg-success/10 text-success border-success/25",
  warning: "bg-warning/10 text-warning border-warning/25",
  danger: "bg-danger/10 text-danger border-danger/25",
  neutral: "bg-surface text-text-secondary border-border-subtle",
};

export function Badge({ children, variant = "accent", className = "" }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.accent,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
