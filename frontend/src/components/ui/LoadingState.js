export function Spinner({ size = "md", className = "" }) {
  const sizeClass =
    size === "sm" ? "h-4 w-4 border-2" : size === "lg" ? "h-8 w-8 border-2" : "h-6 w-6 border-2";

  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block animate-spin rounded-full border-accent/25 border-t-accent ${sizeClass} ${className}`}
    />
  );
}

export function SkeletonBlock({ className = "h-4 w-full" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg bg-surface/80 ${className}`}
    />
  );
}

export function LoadingState({
  title = "Loading anatomical module",
  description = "Preparing educational resources and interface components.",
  className = "",
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary/80 px-6 py-12 text-center ${className}`}
    >
      <Spinner size="lg" />
      <p className="mt-4 font-display text-base font-medium text-text-primary">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-text-secondary">{description}</p>
    </div>
  );
}
