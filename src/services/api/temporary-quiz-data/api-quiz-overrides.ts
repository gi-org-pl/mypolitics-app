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
    // The answers in favour of centralisation gave their points to
    // decentralisation, and none gave any to centralisation, so the axis of
    // the two had a value on one side only. Corrected by the owner's decision
    // of 2026-12-23.
    answerPoints: [
      {
        from: "4daf4e78-cdf8-4b59-b369-040c645ef121", // Decentralizacja
        to: "4f912cfe-9eb5-44e2-ad28-ad8b362d9eea", // Centralizacja
        answerIds: [
          "e59eb757-333d-458f-a4f2-911fec3adbc8", // question 44, strongly agree
          "64ce8267-a2a8-4e44-9702-e4395cb9cf5c", // question 44, partly agree
          "5c56075d-5070-493e-b678-263c378581e2", // question 45, partly disagree
          "a45e0779-32e3-45ac-8506-3c6895249631", // question 45, strongly disagree
          "f5557d48-c978-4019-9346-4a880480e9c8", // question 46, strongly agree
          "9cbfb403-3e37-4198-a215-ff2792364864", // question 46, partly agree
          "2c3645be-c427-4079-83f6-56cbcd897836", // question 47, partly disagree
          "71139de8-4464-4673-ae54-fe72c727ea9e", // question 47, strongly disagree
          "00a5d220-70de-4c88-9bd9-9633d82dbdb1", // question 48, partly disagree
          "ca4ede9d-176c-4245-b24f-fd279f852554", // question 48, strongly disagree
          "4b0f00f2-f38f-4558-a300-07ee6625078f", // question 49, strongly agree
          "9372812a-f44c-47fe-9aba-d64757395ce7", // question 49, partly agree
        ],
      },
    ],
  },
};
