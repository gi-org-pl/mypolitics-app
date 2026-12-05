/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_RESULTS_EMAIL_URL?: string;
  // The full address of the source of answer counts, for the stats chart
  // checkpoint. Unset or blank = no source: nothing is requested.
  readonly VITE_ANSWER_COUNTS_URL?: string;
  // The Google Tag Manager container, `GTM-...`. Unset = no analytics.
  readonly VITE_GTM_ID?: string;
  // "true" = the quizzes of the old site that are not in the API yet are
  // answered by a mock in the browser (local development and the dev site).
  // Anything else = no mock: every request goes to the API.
  readonly VITE_QUIZ_MOCKS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
