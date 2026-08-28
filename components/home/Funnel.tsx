import { ChevronRight, ChevronDown, Megaphone, LayoutTemplate, PhoneCall, UserCheck, CalendarCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [Megaphone, LayoutTemplate, PhoneCall, UserCheck, CalendarCheck];

export function Funnel({ dict }: { dict: Dictionary["home"]["funnel"] }) {
  const last = dict.steps.length - 1;

  return (
    <section className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} align="center" className="mx-auto" />

        <div className="mt-16 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-3">
          {dict.steps.map((label, index) => {
            const Icon = icons[index];
            return (
              <div key={label} className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row">
                <div
                  className={`flex w-full flex-col items-center gap-3 rounded-xl border p-5 text-center lg:h-full lg:justify-center ${
                    index === last
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface-alt text-navy"
                  }`}
                >
                  <Icon className={`size-6 ${index === last ? "text-white" : "text-primary"}`} aria-hidden="true" />
                  <span className="text-sm font-medium leading-snug">{label}</span>
                </div>

                {index < last && (
                  <>
                    <ChevronDown className="size-5 shrink-0 text-muted lg:hidden" aria-hidden="true" />
                    <ChevronRight className="hidden size-5 shrink-0 text-muted lg:block" aria-hidden="true" />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
