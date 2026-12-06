import type { ApiLanguage } from "@/types/survey-publish";

// The editor names Ukrainian by its ISO 639-1 code, the API by the country's.
// A draft read from the API keeps the API's codes, so those pass as they are.
const API_LANGUAGES: Record<string, ApiLanguage> = {
  pl: "pl",
  en: "en",
  uk: "ua",
  ua: "ua",
  ru: "ru",
};

// The API's code of a draft language; nothing for a language the API does not
// have.
export const toApiLanguage = (lang: string): ApiLanguage | undefined =>
  Object.hasOwn(API_LANGUAGES, lang) ? API_LANGUAGES[lang] : undefined;
