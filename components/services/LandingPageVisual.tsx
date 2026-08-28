import { Phone } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries/types";

export function LandingPageVisual({ dict }: { dict: Dictionary["services"]["visuals"]["landing"] }) {
  return (
    <div className="rounded-2xl border border-border bg-surface-alt p-6 sm:p-8">
      <div className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="ml-2 text-xs text-muted">{dict.caption}</span>
      </div>

      <div className="mt-4 space-y-3 rounded-xl border border-border bg-white p-5">
        <div className="h-3 w-3/4 rounded bg-navy/80" />
        <div className="h-2.5 w-full rounded bg-slate-200" />
        <div className="h-2.5 w-5/6 rounded bg-slate-200" />
        <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-medium text-white">
          <Phone className="size-3.5" aria-hidden="true" />
          {dict.cta}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="h-8 rounded-md border border-border bg-surface-alt" />
          <div className="h-8 rounded-md border border-border bg-surface-alt" />
        </div>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-muted">{dict.footnote}</p>
    </div>
  );
}
