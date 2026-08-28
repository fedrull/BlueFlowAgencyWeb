import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function ServiceDetail({
  id,
  icon: Icon,
  eyebrow,
  title,
  paragraphs,
  bullets,
  callout,
  visual,
  reverse = false,
  bordered = true,
}: {
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  bullets: string[];
  callout?: string;
  visual: React.ReactNode;
  reverse?: boolean;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-16 sm:py-20", bordered && "border-t border-border")}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className={reverse ? "lg:order-2" : undefined}>
            <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <span className="mt-5 block text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              {title}
            </h2>

            <div className="mt-5 space-y-4">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            {callout && (
              <p className="mt-5 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-navy">
                {callout}
              </p>
            )}

            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2 text-sm text-navy/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div className={reverse ? "lg:order-1" : undefined}>{visual}</div>
        </div>
      </Container>
    </section>
  );
}
