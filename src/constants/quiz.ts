// The quizzes the app has a page for. This file also reaches the config of
// React Router (the pages to prerender, the sitemap), which loads it without
// the Vite config: it imports nothing and holds no Lingui macros.

// The API has no slugs, so the map is kept by hand: one entry per quiz that
// has a project in this API, from its slug to the identifier of the project.
// The slugs are predefined here until the API has them. The survey to read
// is the one the project names as its latest (`getLatestSurvey`), so a new
// version of a quiz needs no change here. A new quiz needs its entry here
// and its head in `QUIZ_HEADS` (`page-heads.ts`); a test checks both name the
// same quizzes.
export const QUIZ_PROJECT_IDS: Record<string, string> = {
  mypolitics: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
  prezydencki2025: "69ef6c38-7292-4096-a9ef-a58e682dbfde",
};
