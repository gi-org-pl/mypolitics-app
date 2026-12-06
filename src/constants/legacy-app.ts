import { toTrimmedText } from "@/utils/text/toTrimmedText";

// The legacy app (gi-org-pl/mypolitics-app-legacy), where a quiz that is not
// migrated yet is still taken (the owner's decision of 2026-12-05, #538): its
// address from the build, the live site by default.
export const LEGACY_APP_URL =
  toTrimmedText(import.meta.env.VITE_LEGACY_APP_URL) ?? "https://mypolitics.pl";

// The slug of each quiz of the home page in the legacy app
// (`frontend/src/constants/quizzes.tsx` there), by its slug in this app. A
// quiz without one (Warszawski Radar Wyborczy, hidden in the legacy app) has
// no start until it is migrated.
export const LEGACY_QUIZ_SLUGS: Record<string, string> = {
  mypolitics: "mypolitics",
  prezydencki2025: "prezydencki2025",
  "wyborczy-2023": "wyborczy2023",
  "eurowyborczy-2024": "eurowyborczy2024",
  "polskie-lata-90": "1MRfrZ26Fl",
  "600-pytan": "7-vTS639ty",
  "preferencje-muzyczne": "Ff_Cuw4vQH",
  filozoficzny: "yH_h8rnNix",
  "kraje-starozytne": "-TJxxhTS47",
  "orientacja-seksualna": "EYAL5MGNw8",
};
