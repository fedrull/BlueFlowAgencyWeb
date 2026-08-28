import { Search, Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries/types";

export function MetaAdsVisual({ dict }: { dict: Dictionary["services"]["visuals"]["meta"] }) {
  return (
    <div className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-8">
      <div className="flex items-center gap-2 text-sm font-medium text-navy">
        <Sparkles className="size-4 text-primary" aria-hidden="true" />
        {dict.heading}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-white p-5">
          <Search className="size-5 text-primary" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-navy">{dict.googleTitle}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{dict.googleBody}</p>
        </div>
        <div className="rounded-xl border border-primary/30 bg-white p-5">
          <Sparkles className="size-5 text-primary" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-navy">{dict.metaTitle}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">{dict.metaBody}</p>
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">{dict.footnote}</p>
    </div>
  );
}
