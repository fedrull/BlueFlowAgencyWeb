import { PhoneCall, Eye, LineChart, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [PhoneCall, Eye, LineChart, MapPin];

export function WhyBlueFlow({ dict }: { dict: Dictionary["home"]["whyBlueFlow"] }) {
  return (
    <section className="bg-navy py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={dict.eyebrow} title={dict.title} align="center" light className="mx-auto" />

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
          {dict.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-light">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/55">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
