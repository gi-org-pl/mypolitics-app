import { readFileSync } from "node:fs";

const QUIZZES = JSON.parse(
  readFileSync(
    new URL("../../src/utils/vitest/quiz-list.json", import.meta.url),
    "utf8",
  ),
);

/**
 * The reply of the API to `GET /v1/survey?tags=...`: the quizzes of the test
 * data with any of the tags.
 *
 * @param {string} address the whole address of the request
 */
export const readQuizList = (address) => {
  const wanted = (new URL(address).searchParams.get("tags") ?? "").split(",");

  return QUIZZES.filter(({ tags }) => tags.some((tag) => wanted.includes(tag)));
};
