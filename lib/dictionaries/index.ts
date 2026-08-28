import type { Locale } from "../i18n/locales";
import type { Dictionary } from "./types";
import { en } from "./en";
import { sv } from "./sv";

const dictionaries: Record<Locale, Dictionary> = { en, sv };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary } from "./types";
