"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";

import { usePathname } from "next/navigation";

import {
  Check,
  FileText,
  Loader2,
  Mail,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useLeadMagnetForm } from "./useLeadMagnetForm";
import { pathFor } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/locales";
import type { Dictionary } from "@/lib/dictionaries/types";

const VARIANT = "benefit-led-v1";

// Behaviour
const SCROLL_THRESHOLD = 0.4;
const FALLBACK_DELAY_MS = 15_000;
const EXIT_INTENT_MIN_DELAY_MS = 5_000;

// Frequency capping
const DISMISS_TTL_MS =
  30 * 24 * 60 * 60 * 1000;

const STORAGE_KEYS = {
  dismissedAt: "bf-lead-magnet-dismissed-at",
  converted: "bf-lead-magnet-converted",
  shownThisSession:
    "bf-lead-magnet-session-shown",
} as const;

// Not part of the canonical routes map (see lib/i18n/routes.ts) — these are
// noindex conversion endpoints, not indexable/hreflang'd pages.
const THANK_YOU_PATH: Record<Locale, string> = {
  sv: "/tack",
  en: "/en/thank-you",
};

const IS_DEV =
  process.env.NODE_ENV === "development";

type Trigger =
  | "scroll"
  | "exit_intent"
  | "time";

type CloseReason =
  | "close_button"
  | "backdrop"
  | "escape";

function safeGet(
  storage: Storage,
  key: string,
) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(
  storage: Storage,
  key: string,
  value: string,
) {
  try {
    storage.setItem(key, value);
  } catch {
    // Storage unavailable — silently continue.
  }
}

function safeRemove(
  storage: Storage,
  key: string,
) {
  try {
    storage.removeItem(key);
  } catch {
    // Ignore.
  }
}

function shouldShowPopup() {
  /*
   * DEVELOPMENT:
   * Always allow the popup to show again after refresh.
   *
   * This makes testing much easier on localhost.
   * Production frequency capping remains unchanged.
   */
  if (IS_DEV) {
    return true;
  }

  const converted = safeGet(
    window.localStorage,
    STORAGE_KEYS.converted,
  );

  if (converted === "1") {
    return false;
  }

  const shownThisSession = safeGet(
    window.sessionStorage,
    STORAGE_KEYS.shownThisSession,
  );

  if (shownThisSession === "1") {
    return false;
  }

  const dismissedAtRaw = safeGet(
    window.localStorage,
    STORAGE_KEYS.dismissedAt,
  );

  if (dismissedAtRaw) {
    const dismissedAt = Number(
      dismissedAtRaw,
    );

    if (
      Number.isFinite(dismissedAt) &&
      Date.now() - dismissedAt <
        DISMISS_TTL_MS
    ) {
      return false;
    }
  }

  return true;
}

export function EmailPopup({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary["home"]["leadMagnet"];
}) {
  const pathname = usePathname();

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const triggerRef =
    useRef<Trigger | null>(null);

  const hasOpenedRef =
    useRef(false);

  const [visible, setVisible] =
    useState(false);

  const {
    email,
    setEmail,
    honeypot,
    setHoneypot,
    status,
    errorMessage,
    clearError,
    handleSubmit,
  } = useLeadMagnetForm("popup", {
    locale,
    errors: dict.errors,
    successRedirect: THANK_YOU_PATH[locale],

    trackProperties: () => ({
      variant: VARIANT,
      trigger: triggerRef.current,
    }),

    onSuccess: () => {
      /*
       * PRODUCTION:
       * Never show the lead magnet again after
       * a successful conversion.
       *
       * DEVELOPMENT:
       * Don't store conversion state so the
       * popup remains easy to test.
       */
      if (!IS_DEV) {
        safeSet(
          window.localStorage,
          STORAGE_KEYS.converted,
          "1",
        );

        safeRemove(
          window.localStorage,
          STORAGE_KEYS.dismissedAt,
        );
      }

      setVisible(false);
    },
  });

  const hiddenPaths = [
    THANK_YOU_PATH[locale],
    pathFor("contact", locale),
  ];

  const hiddenPath =
    hiddenPaths.some(
      (hidden) =>
        pathname === hidden ||
        pathname.startsWith(
          `${hidden}/`,
        ),
    );

  /*
   * Sync React state with the browser-native
   * dialog.
   */
  useEffect(() => {
    const dialog =
      dialogRef.current;

    if (!dialog) return;

    if (
      visible &&
      !dialog.open
    ) {
      dialog.showModal();
    }

    if (
      !visible &&
      dialog.open
    ) {
      dialog.close();
    }
  }, [visible]);

  /*
   * Popup trigger logic.
   *
   * Open when:
   *
   * - visitor scrolls 40%
   * - desktop visitor shows exit intent
   * - 15 seconds pass as fallback
   *
   * Whichever happens first wins.
   *
   * DEVELOPMENT:
   * Frequency capping is ignored.
   *
   * PRODUCTION:
   * Normal frequency capping applies.
   */
  useEffect(() => {
    if (hiddenPath) return;

    if (!shouldShowPopup()) {
      return;
    }

    hasOpenedRef.current =
      false;

    const startedAt =
      Date.now();

    function openPopup(
      trigger: Trigger,
    ) {
      if (
        hasOpenedRef.current
      ) {
        return;
      }

      if (
        !shouldShowPopup()
      ) {
        return;
      }

      hasOpenedRef.current =
        true;

      triggerRef.current =
        trigger;

      /*
       * Only store session state in production.
       *
       * During development a refresh should
       * allow the popup to appear again.
       */
      if (!IS_DEV) {
        safeSet(
          window.sessionStorage,
          STORAGE_KEYS.shownThisSession,
          "1",
        );
      }

      setVisible(true);

      track(
        "lead_magnet_view",
        {
          source: "popup",
          variant: VARIANT,
          trigger,
          locale,
        },
      );
    }

    function handleScroll() {
      const documentHeight =
        document.documentElement
          .scrollHeight -
        window.innerHeight;

      if (
        documentHeight <= 0
      ) {
        return;
      }

      const progress =
        window.scrollY /
        documentHeight;

      if (
        progress >=
        SCROLL_THRESHOLD
      ) {
        openPopup(
          "scroll",
        );
      }
    }

    function handleMouseOut(
      event: MouseEvent,
    ) {
      const isDesktopPointer =
        window
          .matchMedia(
            "(pointer: fine)",
          )
          .matches;

      if (
        !isDesktopPointer
      ) {
        return;
      }

      const hasBeenOnPageLongEnough =
        Date.now() -
          startedAt >=
        EXIT_INTENT_MIN_DELAY_MS;

      if (
        !hasBeenOnPageLongEnough
      ) {
        return;
      }

      const leavingViewport =
        event.clientY <= 0 &&
        event.relatedTarget ===
          null;

      if (
        leavingViewport
      ) {
        openPopup(
          "exit_intent",
        );
      }
    }

    const fallbackTimer =
      window.setTimeout(
        () => {
          openPopup(
            "time",
          );
        },
        FALLBACK_DELAY_MS,
      );

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    document.addEventListener(
      "mouseout",
      handleMouseOut,
    );

    /*
     * Check immediately in case navigation
     * restores the visitor halfway down
     * the page.
     */
    handleScroll();

    return () => {
      window.clearTimeout(
        fallbackTimer,
      );

      window.removeEventListener(
        "scroll",
        handleScroll,
      );

      document.removeEventListener(
        "mouseout",
        handleMouseOut,
      );
    };
  }, [
    hiddenPath,
    pathname,
    locale,
  ]);

  const dismiss =
    useCallback(
      (
        reason: CloseReason,
      ) => {
        if (!visible) {
          return;
        }

        /*
         * Only remember dismissals
         * in production.
         *
         * In development the popup
         * should be testable again
         * after refresh.
         */
        if (!IS_DEV) {
          safeSet(
            window.localStorage,
            STORAGE_KEYS.dismissedAt,
            Date.now().toString(),
          );
        }

        track(
          "lead_magnet_close",
          {
            source: "popup",
            variant: VARIANT,
            reason,
            trigger:
              triggerRef.current,
            locale,
          },
        );

        setVisible(false);
      },
      [visible, locale],
    );

  function handleDialogClick(
    event: ReactMouseEvent<HTMLDialogElement>,
  ) {
    const dialog =
      event.currentTarget;

    const rect =
      dialog.getBoundingClientRect();

    const clickedInside =
      event.clientX >=
        rect.left &&
      event.clientX <=
        rect.right &&
      event.clientY >=
        rect.top &&
      event.clientY <=
        rect.bottom;

    if (!clickedInside) {
      dismiss(
        "backdrop",
      );
    }
  }

  if (hiddenPath) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lead-magnet-title"
      aria-describedby="lead-magnet-description"
      onClick={
        handleDialogClick
      }
      onCancel={(
        event,
      ) => {
        event.preventDefault();

        dismiss(
          "escape",
        );
      }}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden",
        "rounded-2xl border border-border bg-white p-0 shadow-2xl",
        "max-h-[calc(100dvh-2rem)]",
        "backdrop:bg-navy/60",
        "max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:max-w-none",
        "max-sm:rounded-b-none",
      )}
    >
      <div className="grid md:grid-cols-[0.8fr_1.2fr]">
        {/* PDF visual */}
        <div
          aria-hidden="true"
          className="relative hidden overflow-hidden bg-surface-alt p-8 md:flex md:items-center md:justify-center"
        >
          <div className="absolute -left-12 -top-12 size-40 rounded-full bg-primary/10" />

          <div className="absolute -bottom-16 -right-16 size-48 rounded-full bg-primary/10" />

          <div className="relative -rotate-2 rounded-xl border border-border bg-white p-5 shadow-xl">
            <div className="flex items-center gap-2 text-primary">
              <FileText
                className="size-4"
                aria-hidden="true"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                BlueFlow Agency
              </span>
            </div>

            <div className="mt-8 max-w-37.5">
              <div className="text-xs font-medium uppercase tracking-wider text-primary">
                {dict.popup.mockupEyebrow}
              </div>

              <div className="mt-2 text-xl font-semibold leading-tight text-navy">
                {dict.popup.mockupTitle}
              </div>

              <div className="mt-2 text-xs leading-relaxed text-muted">
                {dict.popup.mockupSubtitle}
              </div>
            </div>

            <div className="mt-8 h-1 w-12 rounded-full bg-primary" />
          </div>
        </div>

        {/* Content */}
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={() =>
              dismiss(
                "close_button",
              )
            }
            aria-label={dict.popup.closeAria}
            className={cn(
              "absolute right-3 top-3 flex size-11 items-center justify-center",
              "rounded-full text-muted transition-colors",
              "hover:bg-surface-alt hover:text-navy",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-primary focus-visible:ring-offset-2",
            )}
          >
            <X
              className="size-5"
              aria-hidden="true"
            />
          </button>

          <div className="pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {dict.popup.badge}
            </p>

            <h2
              id="lead-magnet-title"
              className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-navy sm:text-3xl"
            >
              {dict.popup.title}
            </h2>

            <p
              id="lead-magnet-description"
              className="mt-3 text-sm leading-relaxed text-muted sm:text-base"
            >
              {dict.popup.description}
            </p>
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />

              <p className="text-sm text-navy">
                {dict.popup.bullet1}
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />

              <p className="text-sm text-navy">
                {dict.popup.bullet2}
              </p>
            </div>
          </div>

          <form
            noValidate
            onSubmit={
              handleSubmit
            }
            aria-busy={
              status ===
              "submitting"
            }
            className="mt-6"
          >
            <label
              htmlFor="lead-magnet-email"
              className="text-sm font-medium text-navy"
            >
              {dict.popup.emailLabel}
            </label>

            <div className="relative mt-2">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              />

              <input
                id="lead-magnet-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={dict.emailPlaceholder}
                value={email}
                readOnly={
                  status ===
                  "submitting"
                }
                onChange={(
                  event,
                ) => {
                  setEmail(
                    event.target
                      .value,
                  );

                  clearError();
                }}
                aria-invalid={
                  status ===
                  "error"
                    ? true
                    : undefined
                }
                aria-describedby={
                  status ===
                  "error"
                    ? "lead-magnet-error"
                    : "lead-magnet-helper"
                }
                className={cn(
                  "h-12 w-full rounded-lg border border-border bg-white",
                  "pl-11 pr-4 text-base text-navy",
                  "placeholder:text-slate-400",
                  "transition-[border-color,box-shadow]",
                  "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15",
                  status ===
                    "error" &&
                    "border-red-400",
                )}
              />
            </div>

            {/* Honeypot */}
            <div
              className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="lead-magnet-company_website_confirm">
                Leave this
                field empty
              </label>

              <input
                id="lead-magnet-company_website_confirm"
                name="company_website_confirm"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={
                  honeypot
                }
                onChange={(
                  event,
                ) =>
                  setHoneypot(
                    event.target
                      .value,
                  )
                }
              />
            </div>

            {status ===
              "error" && (
              <p
                id="lead-magnet-error"
                role="alert"
                className="mt-2 text-sm text-red-600"
              >
                {
                  errorMessage
                }
              </p>
            )}

            <button
              type="submit"
              disabled={
                status ===
                "submitting"
              }
              className={cn(
                "mt-3 inline-flex h-12 w-full items-center justify-center gap-2",
                "rounded-lg bg-primary px-6 text-sm font-semibold text-white",
                "transition-[background-color,transform,opacity]",
                "hover:bg-primary-dark",
                "active:translate-y-px",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              {status ===
              "submitting" ? (
                <>
                  <Loader2
                    className="size-4 animate-spin"
                    aria-hidden="true"
                  />

                  {dict.submitting}
                </>
              ) : (
                dict.submit
              )}
            </button>

            <p
              id="lead-magnet-helper"
              className="mt-3 text-center text-xs leading-relaxed text-muted"
            >
              {dict.microcopy}
            </p>
          </form>
        </div>
      </div>
    </dialog>
  );
}
