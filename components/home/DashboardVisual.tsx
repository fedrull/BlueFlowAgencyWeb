import { TrendingUp, TrendingDown } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries/types";

export function DashboardVisual({ dict }: { dict: Dictionary["home"]["dashboard"] }) {
  return (
    <div className="relative w-full max-w-md lg:max-w-none">
      <div className="rounded-2xl border border-white/10 bg-navy p-6 shadow-lg shadow-navy/10 sm:p-7">
        <div>
          <p className="text-sm font-medium text-white">{dict.heading}</p>
          <p className="text-xs text-white/40">{dict.period}</p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3">
          {dict.stats.map((stat) => {
            const positive = !stat.trend.trim().startsWith("-");
            return (
              <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <dt className="text-[11px] uppercase tracking-wide text-white/40">{stat.label}</dt>
                <dd className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-xl font-semibold text-white sm:text-2xl">{stat.value}</span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-medium text-emerald-400">
                    {positive ? (
                      <TrendingUp className="size-3" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="size-3" aria-hidden="true" />
                    )}
                    {stat.trend}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
      <p className="mt-3 text-center text-xs text-muted lg:text-left">{dict.footnote}</p>
    </div>
  );
}
