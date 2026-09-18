import { ShieldCheck, PhoneCall, Eye } from "lucide-react";
import { Container } from "@/components/ui/Container";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [ShieldCheck, PhoneCall, Eye];

export function TrustBar({ items }: { items: Dictionary["home"]["trustBar"]["items"] }) {
  return (
    <section className="border-t border-border bg-white py-14 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {items.map((point, i) => {
            const Icon = icons[i];
            return (
              <div key={point.title} className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{point.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
