import { resultSurveyFixture } from "../results/result.fixture";

export const ABOUT_QUIZ_NAME = "Woda w mieście";
export const ABOUT_QUIZ_PATH = "/quizzes/woda-w-miescie";
export const ABOUT_QUIZ_DESCRIPTION =
  "Skąd bierze się woda w kranie i kto za nią odpowiada? Sprawdź, jakie rozwiązania są Ci najbliższe.";
export const ABOUT_QUIZ_AUTHORS = ["Autor testowy", "Organizacja testowa"];

// A made-up quiz with a description, two authors of no real name and the tag
// of a programme that paid for it.
export const aboutQuizFixture = {
  ...resultSurveyFixture,
  projectId: "0c1d2e3f-5b6a-4798-8a9b-4f1e2d3c4a5c",
  type: "COMMUNITY",
  status: "PUBLISHED",
  title: ABOUT_QUIZ_NAME,
  description: ABOUT_QUIZ_DESCRIPTION,
  slugs: ["woda-w-miescie"],
  authors: ABOUT_QUIZ_AUTHORS.map((name, index) => ({
    id: `author-${index + 1}`,
    name,
    description: index === 0 ? "Pomysł i pytania" : null,
    imageUrl: null,
  })),
  tags: ["world", "listing", "funding-fm"],
};
