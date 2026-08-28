import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Variant = "navy" | "primary";

export function CTASection({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  note,
  variant = "navy",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  note?: string;
  variant?: Variant;
}) {
  return (
    <section className={cn("py-20 sm:py-24", variant === "navy" ? "bg-navy" : "bg-primary")}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-light">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-lg",
              variant === "navy" ? "text-white/60" : "text-white/85",
            )}
          >
            {description}
          </p>
          <div className="mt-9 flex justify-center">
            <Button
              href={ctaHref}
              size="lg"
              icon
              variant={variant === "navy" ? "primary" : "secondary"}
              target={ctaHref.startsWith("http") ? "_blank" : undefined}
              rel={ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              {ctaLabel}
            </Button>
          </div>
          {note && (
            <p
              className={cn(
                "mt-4 text-sm",
                variant === "navy" ? "text-white/40" : "text-white/70",
              )}
            >
              {note}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
