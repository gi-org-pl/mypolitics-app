import { describe, expect, it } from "vitest";

import { QUIZ_COMPARE_LABELS } from "./result-modules";

describe("QUIZ_COMPARE_LABELS", () => {
  it("names the comparison of every quiz whose list has a header, in Polish and in English", () => {
    expect(QUIZ_COMPARE_LABELS).toEqual({
      "qt-2025": { pl: "Z tożsamością", en: "With an identity" },
      prezydencki2025: { pl: "Z kandydatem", en: "With a candidate" },
      "wyborczy-2023": { pl: "Z komitetem", en: "With a committee" },
      "warszawski-radar-wyborczy": {
        pl: "Z kandydatem",
        en: "With a candidate",
      },
      "eurowyborczy-2024": { pl: "Z komitetem", en: "With a committee" },
      "polityka-usa-2022": { pl: "Z partią", en: "With a party" },
      "600-pytan": { pl: "Z ideologią", en: "With an ideology" },
      "test-polityczny-lat-90": { pl: "Z partią", en: "With a party" },
      "kraje-starozytne": { pl: "Z państwem", en: "With a state" },
      "preferencje-muzyczne": {
        pl: "Z typem słuchacza",
        en: "With a listener type",
      },
      "test-meskosci": { pl: "Z typem", en: "With a type" },
      "test-filozoficzny": {
        pl: "Z nurtem filozoficznym",
        en: "With a school of philosophy",
      },
      "test-na-orientacje-seksualna": {
        pl: "Z orientacją",
        en: "With an orientation",
      },
    });
  });
});
