import { Search } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries/types";

export function GoogleAdsIntentVisual({ dict }: { dict: Dictionary["services"]["visuals"]["google"] }) {
  return (
    <div className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-8">
      <div className="flex items-center gap-2 text-sm font-medium text-navy">
        <Search className="size-4 text-primary" aria-hidden="true" />
        {dict.heading}
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <p className="text-sm text-navy">{dict.queryHigh}</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white">
              <div className="h-full w-[92%] rounded-full bg-primary" />
            </div>
            <span className="w-24 shrink-0 text-xs font-medium text-primary">{dict.highIntent}</span>
          </div>
        </div>

        <div>
          <p className="text-sm text-navy">{dict.queryLow}</p>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white">
              <div className="h-full w-[28%] rounded-full bg-slate-400" />
            </div>
            <span className="w-24 shrink-0 text-xs font-medium text-muted">{dict.lowIntent}</span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">{dict.footnote}</p>
    </div>
  );
}
