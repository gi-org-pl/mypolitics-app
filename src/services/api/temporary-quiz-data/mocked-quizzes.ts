import type { MockedQuizSource } from "@/types/quiz-mock";

// TEMPORARY: the registry of the mocks of whole quizzes - the quizzes of the
// old site that are not in the API yet, answered in the browser in the API's
// own shapes. Loaded only through `loadTemporaryMockedQuizzes` (`index.ts`),
// which the API client calls only in a build with `VITE_QUIZ_MOCKS=true`.

// The quizzes the mock serves, by slug, each with the Mongo identifier of its
// survey and the loader of its files. The slug and the identifier of the
// project are in `MOCKED_QUIZ_PROJECT_IDS` (`src/constants/survey.ts`) as
// well, where a test keeps the two in step.
export const TEMPORARY_MOCKED_QUIZZES: Record<string, MockedQuizSource> = {};
