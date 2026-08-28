import { Phone, FileText, DollarSign, Percent } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries/types";

const icons = [Phone, FileText, DollarSign, Percent];

export function TrackingVisual({ dict }: { dict: Dictionary["services"]["visuals"]["tracking"] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-navy p-6 sm:p-8">
      <p className="text-sm font-medium text-white">{dict.heading}</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {dict.points.map((label, i) => {
          const Icon = icons[i];
          return (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-3"
            >
              <Icon className="size-4 shrink-0 text-primary-light" aria-hidden="true" />
              <span className="text-xs font-medium text-white/75">{label}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-white/40">{dict.footnote}</p>
    </div>
  );
}
