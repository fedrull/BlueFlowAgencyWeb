import { HelpCircle, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/dictionaries/types";

export function ProblemSection({ dict }: { dict: Dictionary["home"]["problem"] }) {
  return (
    <section className="bg-surface-alt py-20 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow={dict.eyebrow} title={dict.title} />
            <p className="mt-6 text-base leading-relaxed text-muted">{dict.paragraph1}</p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-8">
            <p className="text-sm font-medium text-navy">{dict.listHeading}</p>
            <ul className="mt-5 space-y-4">
              {dict.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 size-5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-navy/80">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-navy p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary-light">
            <Zap className="size-5" aria-hidden="true" />
          </div>
          <p className="text-base leading-relaxed text-white/80">{dict.calloutText}</p>
        </div>
      </Container>
    </section>
  );
}
