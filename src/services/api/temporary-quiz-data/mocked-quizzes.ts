import type { MockedQuizSource } from "@/types/quiz-mock";
import type { QuizFundingTag, QuizTag } from "@/types/quiz-tags";

// TEMPORARY: the registry of the mocks of whole quizzes - the quizzes of the
// old site that are not in the API yet, answered in the browser in the API's
// own shapes. Loaded only through `loadTemporaryMockedQuizzes` (`index.ts`),
// which the API client calls only in a build with `VITE_QUIZ_MOCKS=true`.

// The quizzes the mock serves, by slug, each with the Mongo identifier of its
// survey on the old site and the loader of its upload bundle: the bodies that
// create the quiz in the API (`quizBundleSchema`), made from the old site's
// data by `toQuizBundle`. Each bundle is a chunk of its own, loaded on the
// first request about its quiz. The slug and the identifier of the project
// are in `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`) as well, where
// a test keeps the two in step.
export const TEMPORARY_MOCKED_QUIZZES: Record<string, MockedQuizSource> = {
  "wyborczy-2023": {
    legacySurveyId: "64ff89410de1e01720325717",
    load: async () =>
      (await import("./quiz-bundle-wyborczy-2023.json")).default,
  },
  "warszawski-radar-wyborczy": {
    legacySurveyId: "6604a6317ccfd000081658cf",
    load: async () =>
      (await import("./quiz-bundle-warszawski-radar-wyborczy.json")).default,
  },
  "eurowyborczy-2024": {
    legacySurveyId: "664b9e8421aaa90007ed7bdd",
    load: async () =>
      (await import("./quiz-bundle-eurowyborczy-2024.json")).default,
  },
  "polityka-usa": {
    legacySurveyId: "604d5c724cb55b0006901e9b",
    load: async () => (await import("./quiz-bundle-polityka-usa.json")).default,
  },
  "2137values": {
    legacySurveyId: "6050b1e94cb55b0006bdebdf",
    load: async () => (await import("./quiz-bundle-2137values.json")).default,
  },
  "600-pytan": {
    legacySurveyId: "604cdf356ab38a000755286e",
    load: async () => (await import("./quiz-bundle-600-pytan.json")).default,
  },
  "polskie-lata-90": {
    legacySurveyId: "604d27cc4e81ee00064fc505",
    load: async () =>
      (await import("./quiz-bundle-polskie-lata-90.json")).default,
  },
  "kraje-starozytne": {
    legacySurveyId: "606d83eb9e9c380006447f27",
    load: async () =>
      (await import("./quiz-bundle-kraje-starozytne.json")).default,
  },
  "preferencje-muzyczne": {
    legacySurveyId: "606b01d09e9c38000617c2d2",
    load: async () =>
      (await import("./quiz-bundle-preferencje-muzyczne.json")).default,
  },
  "test-meskosci": {
    legacySurveyId: "60683ab99e9c380006f2db00",
    load: async () =>
      (await import("./quiz-bundle-test-meskosci.json")).default,
  },
  filozoficzny: {
    legacySurveyId: "606cc9a79e9c38000636dd8e",
    load: async () => (await import("./quiz-bundle-filozoficzny.json")).default,
  },
  "orientacja-seksualna": {
    legacySurveyId: "604f4ee04cb55b0006aa9a8b",
    load: async () =>
      (await import("./quiz-bundle-orientacja-seksualna.json")).default,
  },
  // The quizzes of the educational section, made in the editor or in the
  // quiz template sheet and never on the old site (`TEMPORARY_DRAFT_QUIZZES`).
  // Each identifier is the first 24 digits of its draft's.
  europe: {
    legacySurveyId: "2c09509226c447cbbbea7ae1",
    load: async () => (await import("./quiz-bundle-europe.json")).default,
  },
  "local-government": {
    legacySurveyId: "80b856dfbff4463fbe446a4f",
    load: async () =>
      (await import("./quiz-bundle-local-government.json")).default,
  },
  history: {
    legacySurveyId: "36aaa85de49e419d82e0addd",
    load: async () => (await import("./quiz-bundle-history.json")).default,
  },
  "civil-defence-in-a-crisis": {
    legacySurveyId: "f739ac89f7124026bdbf1a5b",
    load: async () =>
      (await import("./quiz-bundle-civil-defence-in-a-crisis.json")).default,
  },
  "witkacy-uncovered": {
    legacySurveyId: "ed4ddcf36e36480da2c2163e",
    load: async () =>
      (await import("./quiz-bundle-witkacy-uncovered.json")).default,
  },
  "small-gesture-big-change": {
    legacySurveyId: "122193db9d694bfbbe515c76",
    load: async () =>
      (await import("./quiz-bundle-small-gesture-big-change.json")).default,
  },
  "world-leaders": {
    legacySurveyId: "4e2da3cca2324b7c85078b88",
    load: async () =>
      (await import("./quiz-bundle-world-leaders.json")).default,
  },
  "do-you-know-poland": {
    legacySurveyId: "7be016d3dff847da899da7c0",
    load: async () =>
      (await import("./quiz-bundle-do-you-know-poland.json")).default,
  },
  "us-states": {
    legacySurveyId: "69c0871af4584769b410d2e9",
    load: async () => (await import("./quiz-bundle-us-states.json")).default,
  },
  "youth-councillor-in-practice": {
    legacySurveyId: "3e562f752d984326a6e36041",
    load: async () =>
      (await import("./quiz-bundle-youth-councillor-in-practice.json")).default,
  },
};

// The mocked quizzes whose source is a quiz draft - `draft-<slug>.json`, the
// file the editor exports and imports - rather than the data of the old
// site, each with the tags its bundle carries: its topics (no catalogue entry
// gives them: the quizzes of the educational section are not in the
// catalogue) and the grant whose marking it shows.
// Their bundles are made by `toDraftQuizBundle`, the bodies the editor sends
// when it publishes a draft.
export const TEMPORARY_DRAFT_QUIZ_TAGS: Readonly<
  Record<string, readonly (QuizTag | QuizFundingTag)[]>
> = {
  europe: ["politics", "world", "funding-fm"],
  "local-government": ["politics", "funding-fm"],
  history: ["history", "funding-fm"],
  "civil-defence-in-a-crisis": ["politics", "funding-fm"],
  "witkacy-uncovered": ["history", "funding-fm"],
  "small-gesture-big-change": ["world", "funding-fm"],
  "world-leaders": ["world", "politics", "funding-fm"],
  "do-you-know-poland": ["history", "funding-fm"],
  "us-states": ["world", "funding-fm"],
  "youth-councillor-in-practice": ["politics", "funding-fm"],
};

export const TEMPORARY_DRAFT_QUIZZES: readonly string[] = Object.keys(
  TEMPORARY_DRAFT_QUIZ_TAGS,
);
