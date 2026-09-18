"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n/locales";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type LeadMagnetSource =
  | "popup"
  | "inline_homepage";

export type LeadMagnetStatus =
  | "idle"
  | "submitting"
  | "error";

const DEFAULT_ERRORS = {
  invalidEmail:
    "Kontrollera att e-postadressen är rätt.",
  generic:
    "Något gick fel. Försök igen.",
  rateLimited:
    "För många försök just nu. Prova igen om en stund.",
};

type LeadMagnetErrors =
  typeof DEFAULT_ERRORS;

type LeadMagnetOptions = {
  onSuccess?: () => void;

  errors?: Partial<LeadMagnetErrors>;

  // Included on every lead_magnet_* event fired by this hook.
  locale?: Locale;

  trackProperties?:
    | Record<string, unknown>
    | (() => Record<string, unknown>);

  successRedirect?: string;
};

/**
 * Shared submit/validation logic for every
 * email-only lead-magnet form on the site.
 *
 * Used by:
 * - EmailPopup
 * - Inline homepage lead magnet
 *
 * Both use the same backend contract:
 *
 * {
 *   email,
 *   company_website_confirm
 * }
 */
export function useLeadMagnetForm(
  source: LeadMagnetSource,
  options?: LeadMagnetOptions,
) {
  const router = useRouter();

  const messages: LeadMagnetErrors = {
    ...DEFAULT_ERRORS,
    ...options?.errors,
  };

  const [email, setEmail] =
    useState("");

  const [honeypot, setHoneypot] =
    useState("");

  const [status, setStatus] =
    useState<LeadMagnetStatus>("idle");

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");

  function clearError() {
    if (status !== "error") {
      return;
    }

    setStatus("idle");
    setErrorMessage("");
  }

  function getTrackProperties() {
    if (
      typeof options?.trackProperties ===
      "function"
    ) {
      return options.trackProperties();
    }

    return (
      options?.trackProperties ?? {}
    );
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (
      status === "submitting"
    ) {
      return;
    }

    const normalizedEmail =
      email
        .trim()
        .toLowerCase();

    if (
      !EMAIL_PATTERN.test(
        normalizedEmail,
      )
    ) {
      setStatus("error");

      setErrorMessage(
        messages.invalidEmail,
      );

      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response =
        await fetch(
          "/api/lead-magnet",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              email:
                normalizedEmail,

              company_website_confirm:
                honeypot,
            }),
          },
        );

      const body =
        await response
          .json()
          .catch(() => null);

      if (!response.ok) {
        const code =
          body?.error as
            | string
            | undefined;

        if (
          code ===
          "rate_limited"
        ) {
          throw new Error(
            messages.rateLimited,
          );
        }

        throw new Error(
          messages.generic,
        );
      }

      const extra =
        getTrackProperties();

      track(
        "lead_magnet_submit",
        {
          source,
          locale: options?.locale,
          ...extra,
        },
      );

      options?.onSuccess?.();

      router.push(
        options?.successRedirect ??
          "/tack",
      );
    } catch (error) {
      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : messages.generic,
      );

      const extra =
        getTrackProperties();

      track(
        "lead_magnet_error",
        {
          source,
          locale: options?.locale,
          ...extra,
        },
      );
    }
  }

  return {
    email,
    setEmail,

    honeypot,
    setHoneypot,

    status,
    setStatus,

    errorMessage,
    setErrorMessage,

    clearError,
    handleSubmit,
  };
}