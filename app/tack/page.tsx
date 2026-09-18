import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Tack | BlueFlow Agency",
  robots: { index: false, follow: false },
};

export default function TackPage() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="size-6" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-navy">Tack!</h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Kolla din mail (och skräpposten) för guiden.
          </p>
        </div>
      </Container>
    </section>
  );
}
