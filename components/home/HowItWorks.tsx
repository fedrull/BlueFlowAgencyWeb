import { Compass, Target, MousePointerClick, LineChart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [Compass, Target, MousePointerClick, LineChart];

export function HowItWorks({ dict }: { dict: Dictionary["home"]["howItWorks"] }) {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} align="center" className="mx-auto" />

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="absolute top-6 left-0 right-0 hidden h-px bg-border lg:block" aria-hidden="true" />
          {dict.steps.map((step, i) => {
            const Icon = icons[i];
            const number = String(i + 1).padStart(2, "0");
            return (
              <div key={step.title} className="relative flex flex-col items-start">
                <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                  {number}
                </div>
                <Icon className="mt-5 size-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
