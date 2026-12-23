import { listedQuizzesLoader } from "./listedQuizzesLoader";

// The slugs of the listed quizzes (`listedQuizzesLoader`), read while this
// module is imported: `loadListedQuizSlugs` imports it with a runner that can
// load nothing more, and so not the mocks of quizzes, once the import is over.
export const LISTED_QUIZ_SLUGS: readonly string[] = (
  await listedQuizzesLoader()
).map(({ slug }) => slug);
