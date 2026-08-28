"use client";

import { usePathname } from "next/navigation";
import { getAlternatePath } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/locales";
import { cn } from "@/lib/utils";

// Note: these use plain <a> tags rather than next/link on purpose. English
// and Swedish routes share one root layout (see app/layout.tsx), so a
// client-side transition between them would leave the Navbar/Footer — which
// are only computed when the root layout runs — showing the old locale. A
// full navigation re-runs the root layout server-side with the correct
// locale. Switching language is infrequent enough that this costs nothing
// in practice.

export function LanguageSwitcher({
  locale,
  label,
  className,
  light,
}: {
  locale: Locale;
  label: string;
  className?: string;
  light?: boolean;
}) {
  const pathname = usePathname();
  const enHref = getAlternatePath(pathname, "en");
  const svHref = getAlternatePath(pathname, "sv");

  const inactive = light ? "text-white/45 hover:text-white" : "text-muted hover:text-navy";
  const active = light ? "text-white" : "text-navy";

  return (
    <div
      role="group"
      className={cn("flex items-center gap-1.5 text-sm font-medium", className)}
      aria-label={label}
    >
      <a
        href={enHref}
        aria-current={locale === "en" ? "true" : undefined}
        className={locale === "en" ? active : inactive}
      >
        EN
      </a>
      <span className={light ? "text-white/20" : "text-border"} aria-hidden="true">
        |
      </span>
      <a
        href={svHref}
        aria-current={locale === "sv" ? "true" : undefined}
        className={locale === "sv" ? active : inactive}
      >
        SV
      </a>
    </div>
  );
}
