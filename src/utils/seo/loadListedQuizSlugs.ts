import path from "node:path";
import babel from "@rolldown/plugin-babel";
import { runnerImport } from "vite";

// Relative imports: React Router loads this file for its config, where the
// `@` alias is not resolved.
import { readQuizListMinimum } from "../quiz-list/readQuizListMinimum";

type ListedQuizzesModule =
  typeof import("../../services/api/listedQuizzesLoader");

// Vite loads the config, and so this file, several times in one build. The
// list is read once, so that the prerender and the sitemap have the same
// quizzes.
const cache = globalThis as { listedQuizSlugs?: Promise<string[]> };

const readSlugs = async (): Promise<string[]> => {
  const { module } = await runnerImport<ListedQuizzesModule>(
    path.resolve("src/services/api/listedQuizzesLoader.ts"),
    {
      configFile: false,
      mode: "production",
      resolve: { alias: { "@": path.resolve("src") } },
      plugins: [babel({ plugins: ["@lingui/babel-plugin-lingui-macro"] })],
    },
  );

  return (await module.listedQuizzesLoader()).map(({ slug }) => slug);
};

// The slugs of the quizzes of the API's list that get a page when the site is
// built (`listedQuizzesLoader`), for the config of React Router. The loader is
// a module of the app, which needs the alias and the macros of Vite's config:
// here it runs with them, apart from the build. It rejects, and so stops the
// build, when the build needs the list and the API does not give it.
export const loadListedQuizSlugs = async (): Promise<string[]> => {
  if (readQuizListMinimum(process.env.VITE_QUIZ_LIST_MIN) === undefined) {
    return [];
  }

  cache.listedQuizSlugs ??= readSlugs();

  return cache.listedQuizSlugs;
};
