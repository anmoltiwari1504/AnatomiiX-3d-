import { Container } from "./Container";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  containerClassName = "",
  align = "left",
}) {
  const alignmentClass = align === "center" ? "mx-auto text-center" : "";

  return (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <Container className={containerClassName}>
        {(eyebrow || title || description) && (
          <div className={`max-w-2xl ${alignmentClass} mb-12 sm:mb-14`}>
            {eyebrow && (
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
