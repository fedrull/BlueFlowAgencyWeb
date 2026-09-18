"use client";

import { useEffect, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SHOW_DELAY_MS = 8000;
const STORAGE_KEY = "bf-lead-magnet-shown";
const HIDDEN_PATHS = ["/tack"];

type Status = "idle" | "submitting" | "error";

export function EmailPopup() {
  const pathname = usePathname();
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (HIDDEN_PATHS.includes(pathname)) return;

    let alreadyShown = false;
    try {
      alreadyShown = localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      // Storage unavailable (private mode, blocked cookies) — show once per page load instead.
    }
    if (alreadyShown) return;

    const timer = setTimeout(() => {
      setVisible(true);
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore — worst case the popup can reappear on a future visit.
      }
    }, SHOW_DELAY_MS);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (HIDDEN_PATHS.includes(pathname) || !visible) return null;

  function close() {
    setVisible(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus("error");
      setErrorMessage("Ange en giltig e-postadress.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/lead-magnet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), company_website_confirm: honeypot }),
      });

      const body = await response.json().catch(() => null);

      if (!response.ok) {
        const code = body?.error as string | undefined;
        const message =
          code === "rate_limited"
            ? "För många försök just nu — prova igen om en stund."
            : "Något gick fel. Försök igen.";
        throw new Error(message);
      }

      setVisible(false);
      router.push("/tack");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Något gick fel. Försök igen.");
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-magnet-title"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
      onClick={close}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-border bg-white p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Stäng"
          className="absolute right-4 top-4 rounded-full p-1.5 text-muted transition-colors hover:bg-surface-alt hover:text-navy"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <h2 id="lead-magnet-title" className="pr-8 text-2xl font-semibold tracking-tight text-navy">
          Få guiden gratis
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          5 misstag lokala hantverkare gör i sin marknadsföring online
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-3">
          <label htmlFor="lead-magnet-email" className="sr-only">
            E-postadress
          </label>
          <input
            id="lead-magnet-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="din@epost.se"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "lead-magnet-error" : undefined}
            className={cn(
              "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15",
              status === "error" && "border-red-400",
            )}
          />

          {/* Honeypot field: hidden from sighted users and, via aria-hidden and
              tabIndex, from assistive tech and keyboard navigation. Left empty
              by real visitors; bots that auto-fill every input trip it. */}
          <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="lead-magnet-company_website_confirm">Leave this field empty</label>
            <input
              id="lead-magnet-company_website_confirm"
              name="company_website_confirm"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {status === "error" && (
            <p id="lead-magnet-error" role="alert" className="text-sm text-red-500">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-60"
          >
            {status === "submitting" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {status === "submitting" ? "Skickar…" : "Få guiden"}
          </button>
        </form>
      </div>
    </div>
  );
}
