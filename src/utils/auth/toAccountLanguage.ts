import type { AccountLanguage } from "@/types/auth";

// The language of the account's e-mails for the language of the app: English
// for English, Polish for everything else.
export const toAccountLanguage = (locale: string): AccountLanguage =>
  locale.toLowerCase().startsWith("en") ? "en" : "pl";
