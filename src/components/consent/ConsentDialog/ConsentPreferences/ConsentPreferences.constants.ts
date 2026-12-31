import { msg } from "@lingui/core/macro";

import type { ConsentScriptDefinition } from "./ConsentPreferences.types";

// The tools of the preferences, by how much the app uses them, with the names
// and the descriptions of the legacy app where it had them. The dialog shows
// those the build asks about (`getConsentCategories`).
export const CONSENT_SCRIPTS: ConsentScriptDefinition[] = [
  {
    id: "ga4",
    name: "Google Analytics 4",
    description: msg`Monitorowanie, analizowanie i optymalizacja ruchu`,
  },
  {
    id: "posthog",
    name: "PostHog",
    description: msg`Sprawdzanie, jak używany jest serwis: odwiedzane strony, postęp w quizie i wybrane akcje, bez odpowiedzi i wyników`,
  },
  {
    id: "adsbygoogle",
    name: "Ads by Google",
    description: msg`Publikowanie i zarządzanie kampaniami reklamowymi w celu docierania do odpowiednich odbiorców i promowania produktów lub usług.`,
  },
];
