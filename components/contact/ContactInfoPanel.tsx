import { Mail, ShieldCheck, MessageCircle, Search } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [MessageCircle, Search, ShieldCheck];

export function ContactInfoPanel({ dict }: { dict: Dictionary["contact"]["info"] }) {
  return (
    <div className="rounded-2xl bg-navy p-8 sm:p-10">
      <p className="text-sm font-medium text-white">{dict.reassurance}</p>

      <div className="mt-8 space-y-6">
        {dict.steps.map((step, index) => {
          const Icon = icons[index];
          return (
            <div key={step.title} className="flex items-start gap-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-primary-light">
                <Icon className="size-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/50">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white"
        >
          <Mail className="size-4" aria-hidden="true" />
          {siteConfig.email}
        </a>
      </div>
    </div>
  );
}
