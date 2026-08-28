import { cn } from "@/lib/utils";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="30" height="30" rx="8" fill={light ? "#ffffff" : "#0a0f1e"} fillOpacity={light ? "0.08" : "1"} />
        <path
          d="M8 20.5C8 20.5 10.5 21.5 13 19.5C15.5 17.5 14.5 14.5 17 12.5C19.5 10.5 22 11.5 22 11.5"
          stroke="#2456e6"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="22" cy="11.5" r="1.8" fill="#5b8bf5" />
      </svg>
      <span
        className={cn(
          "text-lg font-semibold tracking-tight",
          light ? "text-white" : "text-navy",
        )}
      >
        BlueFlow
        <span className={cn("ml-1 font-normal", light ? "text-white/60" : "text-muted")}>
          Agency
        </span>
      </span>
    </span>
  );
}
