import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-accent text-bg-primary hover:bg-sky-300 shadow-[0_0_24px_-6px_rgba(56,189,248,0.55)] font-semibold",
  secondary:
    "bg-surface text-text-primary border border-border-subtle hover:border-border-accent hover:bg-surface-elevated font-medium",
  outline:
    "bg-transparent text-text-primary border border-border-subtle hover:border-accent/50 hover:text-accent font-medium",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface/60 font-medium",
  danger:
    "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25 font-medium",
};

const SIZE_CLASSES = {
  sm: "h-9 px-3.5 text-xs rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-base rounded-xl gap-2.5",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  type = "button",
  disabled = false,
  ...props
}) {
  const classes = [
    "inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 cursor-pointer select-none",
    "disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href && !disabled) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}
