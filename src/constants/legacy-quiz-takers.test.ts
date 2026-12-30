import { describe, expect, it } from "vitest";

import { LEGACY_QUIZ_TAKERS } from "./legacy-quiz-takers";

// The counters of the old site on 2026-12-30. They only grow, so a later
// reading is never below them.
const COUNTED_ON_THE_OLD_SITE: [slug: string, takers: number][] = [
  ["wyborczy-2023", 749_187],
  ["test-na-orientacje-seksualna", 461_222],
  ["eurowyborczy-2024", 132_831],
  ["test-filozoficzny", 97_320],
  ["600-pytan", 79_821],
  ["preferencje-muzyczne", 59_920],
  ["test-polityczny-lat-90", 57_545],
  ["test-meskosci", 49_668],
  ["2137values", 42_044],
  ["warszawski-radar-wyborczy", 35_209],
  ["kraje-starozytne", 20_576],
  ["polityka-usa-2022", 9744],
];

describe("LEGACY_QUIZ_TAKERS", () => {
  it.each(COUNTED_ON_THE_OLD_SITE)(
    "has what the old site counted for %s",
    (slug, takers) => {
      expect(LEGACY_QUIZ_TAKERS[slug]).toBeGreaterThanOrEqual(takers);
    },
  );

  it.each(["qt-2025", "prezydencki2025"])(
    "has nothing for %s, counted by the API all along",
    (slug) => {
      expect(LEGACY_QUIZ_TAKERS).not.toHaveProperty(slug);
    },
  );
});
