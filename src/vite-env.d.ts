/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_RESULTS_EMAIL_URL?: string;
  // The full address of the source of answer counts, for the stats chart
  // checkpoint. Unset or blank = no source: nothing is requested.
  readonly VITE_ANSWER_COUNTS_URL?: string;
  // "true" = the quizzes of the old site that are not in the API yet are
  // answered by a mock in the browser (local development and the dev site).
  // Anything else = no mock: every request goes to the API.
  readonly VITE_QUIZ_MOCKS?: string;
  // The address of the legacy app, where a quiz that is not migrated yet is
  // taken. Unset or blank = the live site (https://mypolitics.pl).
  readonly VITE_LEGACY_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
