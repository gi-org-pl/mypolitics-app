// The quizzes the app has a page for by itself. This file also reaches the
// config of React Router (the pages to prerender, the sitemap), which loads it
// without the Vite config: it imports nothing and holds no Lingui macros.

// The quizzes published before the API had slugs, each from its slug to the
// identifier of its project. While no published version has the slug, the
// survey to read is the one the project names as its latest (`getQuiz`). A
// version without result sections finds the list the app keeps for it by the
// same entry (`temporary-quiz-data`). A quiz of the API's list needs no
// entry: the build gives it its page (`listedQuizzesLoader`). An entry here
// needs its head in `QUIZ_HEADS` (`page-heads.ts`); a test checks both name
// the same quizzes.
export const QUIZ_PROJECT_IDS: Record<string, string> = {
  "qt-2025": "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
  prezydencki2025: "69ef6c38-7292-4096-a9ef-a58e682dbfde",
};

// The tags of those quizzes, by the project, for as long as the API has no
// tagged version of them: the lists show each with these tags until one is
// published and tagged, and from then on the API's own (`getQuizCatalogue`).
// A tag is an id of `QUIZ_TAGS` or `QUIZ_SPECIAL_TAGS`.
export const QUIZ_PROJECT_TAGS: Record<string, readonly string[]> = {
  "5ab50822-e95e-4c7c-a1d6-14aceb68f108": ["hero", "listing", "politics"],
  "69ef6c38-7292-4096-a9ef-a58e682dbfde": [
    "featured",
    "listing",
    "elections",
    "politics",
  ],
};
