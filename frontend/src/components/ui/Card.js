export function Card({
  children,
  className = "",
  interactive = false,
  ...props
}) {
  return (
    <div
      className={[
        "rounded-2xl border border-border-subtle bg-bg-secondary/90 backdrop-blur-sm",
        interactive
          ? "transition-all duration-300 hover:-translate-y-0.5 hover:border-border-accent hover:bg-surface/80 hover:shadow-[0_12px_32px_-12px_rgba(56,189,248,0.18)]"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={`p-6 pb-3 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }) {
  return (
    <h3
      className={`font-display text-lg font-semibold tracking-tight text-text-primary ${className}`}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = "" }) {
  return (
    <p className={`mt-1.5 text-sm leading-relaxed text-text-secondary ${className}`}>
      {children}
    </p>
  );
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-6 pt-2 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = "" }) {
  return (
    <div
      className={`flex items-center justify-between border-t border-border-subtle px-6 py-4 ${className}`}
    >
      {children}
    </div>
  );
}
