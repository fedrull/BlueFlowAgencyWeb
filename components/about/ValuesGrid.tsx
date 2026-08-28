import { Eye, BookOpen, Gauge, MessagesSquare, Handshake, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [Eye, BookOpen, Gauge, MessagesSquare, Handshake, ShieldCheck];

export function ValuesGrid({ dict }: { dict: Dictionary["about"]["values"] }) {
  return (
    <section className="border-t border-border bg-surface-alt py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} align="center" className="mx-auto" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dict.items.map((value, i) => {
            const Icon = icons[i];
            return (
              <div key={value.title} className="h-full rounded-2xl border border-border bg-white p-7">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold text-navy">{value.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{value.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
