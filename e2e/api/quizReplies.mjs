import { readFileSync } from "node:fs";

const QUIZZES = JSON.parse(
  readFileSync(
    new URL("../../src/utils/vitest/quiz-list.json", import.meta.url),
    "utf8",
  ),
);

/**
 * A quiz as the list of the API sends it: without its time and its day, and
 * without its hidden orientations and the type and colour of the others.
 */
const toListItem = ({ averageFinishTime, createdAt, ...quiz }) => ({
  ...quiz,
  orientations: quiz.orientations
    .filter(({ isHidden }) => !isHidden)
    .map(({ id, generalName, logoUrl, avatar }) => ({
      id,
      generalName,
      logoUrl,
      avatar,
    })),
});

/**
 * The reply of the API to `GET /v1/survey?tags=...`: the quizzes of the test
 * data with any of the tags.
 *
 * @param {string} address the whole address of the request
 */
export const readQuizList = (address) => {
  const wanted = (new URL(address).searchParams.get("tags") ?? "").split(",");

  return QUIZZES.filter(({ tags }) =>
    tags.some((tag) => wanted.includes(tag)),
  ).map(toListItem);
};

/**
 * What the test data has of the reply to `GET /v1/survey/{id}`: a quiz with
 * its time, its day and its whole orientations, and no questions.
 *
 * @param {string} surveyId
 */
export const readQuizDetails = (surveyId) => {
  const quiz = QUIZZES.find(({ id }) => id === surveyId);

  if (!quiz) return undefined;

  const { project, questionCount, ...details } = quiz;

  return { ...details, projectId: project.id };
};
