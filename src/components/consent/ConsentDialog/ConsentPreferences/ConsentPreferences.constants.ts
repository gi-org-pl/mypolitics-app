import { msg } from "@lingui/core/macro";

import type { ConsentScriptDefinition } from "./ConsentPreferences.types";

// The scripts of the preferences, in the order, with the names and the
// descriptions of the legacy app (`frontend/src/utils/scriptsManager.ts`).
export const CONSENT_SCRIPTS: ConsentScriptDefinition[] = [
  {
    id: "adsbygoogle",
    name: "Ads by Google",
    description: msg`Prowadzenie i mierzenie kampanii reklamowych w Google, bez dopasowywania reklam do Ciebie.`,
  },
  {
    id: "abgoogle",
    name: "Google A/B Experiment",
    description: msg`Tworzenie eksperymentów A/B w celu testowania różnych wariantów i poprawy efektywności.`,
  },
  {
    id: "ga4",
    name: "Google Analytics 4",
    description: msg`Monitorowanie, analizowanie i optymalizacja ruchu`,
  },
  {
    id: "metapixel",
    name: "Meta Pixel",
    description: msg`Monitorowanie, analizowanie i optymalizacja ruchu`,
  },
  {
    id: "hotjar",
    name: "Hotjar",
    description: msg`Monitorowanie i analizowanie kliknięć na stronie i zachowania użytkownika`,
  },
  {
    id: "amplitude",
    name: "Amplitude",
    description: msg`Monitorowanie, analizowanie, optymalizacja ruchu, kliknięć na stronie i zachowania użytkownika`,
  },
];
