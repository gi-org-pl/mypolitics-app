import type { ApiQuizBundleOverrides } from "@/types/quiz-mock";

// TEMPORARY: what the bundles of the quizzes the app takes from the API change
// over the API's data, by slug (`QUIZ_PROJECT_IDS`). The generator
// (`toApiQuizBundle`) writes each into `quiz-bundle-<slug>.json`; the app keeps
// reading the API until the bundles are uploaded.
export const TEMPORARY_API_QUIZ_OVERRIDES: Record<
  string,
  ApiQuizBundleOverrides
> = {
  mypolitics: {
    // The compass axes, renamed by the owner on 2026-12-12.
    axisNames: {
      "8bd5f826-1aed-409b-8a6e-da4a76189c03": "Gospodarka", // compass_x_axis
      "092ea01d-2d31-4ee2-ae30-deffa1c7c096": "Światopogląd", // compass_y_axis
    },
    // The feminine form, misspelled in the API.
    orientationNames: {
      "8625fa1f-e39e-4183-8a37-5d78fa6c3c85": JSON.stringify(
        {
          m: "Konserwatywny wolnościowiec",
          f: "Konserwatywna wolnościowczyni",
          slogan: "Wolność, własność, brak kontroli!",
        },
        null,
        2,
      ),
    },
  },
};
