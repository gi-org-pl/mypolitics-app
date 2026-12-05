import type { TranslatedText } from "@/types/text";

// The name of the comparison with the orientations of a quiz's header, on its
// tab, by the slug of the quiz: what the quiz compares with, as the old site
// named it. A parameter of the app alone - the API does not hold it - so it is
// not part of any list: it is added to the header of the quiz when the quiz is
// read, wherever the header comes from. A quiz whose list has no header
// (2137values) has no comparison, so it has no name here.
export const QUIZ_COMPARE_LABELS: Record<string, TranslatedText> = {
  mypolitics: { pl: "Z tożsamością", en: "With an identity" },
  prezydencki2025: { pl: "Z kandydatem", en: "With a candidate" },
  "wyborczy-2023": { pl: "Z komitetem", en: "With a committee" },
  "warszawski-radar-wyborczy": { pl: "Z kandydatem", en: "With a candidate" },
  "eurowyborczy-2024": { pl: "Z komitetem", en: "With a committee" },
  "polityka-usa": { pl: "Z partią", en: "With a party" },
  "600-pytan": { pl: "Z ideologią", en: "With an ideology" },
  "polskie-lata-90": { pl: "Z partią", en: "With a party" },
  "kraje-starozytne": { pl: "Z państwem", en: "With a state" },
  "preferencje-muzyczne": {
    pl: "Z typem słuchacza",
    en: "With a listener type",
  },
  "test-meskosci": { pl: "Z typem", en: "With a type" },
  filozoficzny: {
    pl: "Z nurtem filozoficznym",
    en: "With a school of philosophy",
  },
};
