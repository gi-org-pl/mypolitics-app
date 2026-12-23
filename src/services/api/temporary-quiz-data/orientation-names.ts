import type { QuizBundleNames } from "@/types/quiz-mock";

// TEMPORARY: the corrected names of the orientations of the old quizzes, by
// quiz slug, then by orientation type and the name the old site's data holds
// (`legacy-<slug>.json`, which stays as it was exported). The bundle generator
// (`toQuizBundle`) writes each in place of the old name before anything else,
// so the icons, colours, avatars and descriptions of a renamed orientation
// are given under its corrected name. Read only by the generator's test.

export const TEMPORARY_ORIENTATION_NAMES: Record<string, QuizBundleNames> = {
  // The old site wrote these four in lower case (the owner, 2026-12-13: they
  // start with a capital letter like the names of every other quiz).
  "orientacja-seksualna": {
    IDEOLOGY: {
      homoseksualizm: "Homoseksualizm",
      heteroseksualizm: "Heteroseksualizm",
      biseksualizm: "Biseksualizm",
      aseksualizm: "Aseksualizm",
    },
    PARTY: {
      homoseksualizm: "Homoseksualizm",
      heteroseksualizm: "Heteroseksualizm",
      biseksualizm: "Biseksualizm",
      aseksualizm: "Aseksualizm",
    },
  },
  // Misspelled on the old site.
  "polskie-lata-90": {
    PARTY: {
      "Samoobrona Rzeczpospolitej Polskiej":
        "Samoobrona Rzeczypospolitej Polskiej",
      "Porozumienie Centtum": "Porozumienie Centrum",
    },
  },
  "wyborczy-2023": {
    IDEOLOGY: {
      "Konserwatyzmy liberalizm": "Konserwatywny liberalizm",
    },
  },
};
