import { resultSurveyFixture } from "../results/result.fixture";

export const ABOUT_QUIZ_DESCRIPTION =
  "Sprawdź, która tożsamość jest Ci najbliższa i co o tym decyduje. Na końcu zobaczysz, z kim Ci po drodze.";
export const ABOUT_QUIZ_AUTHORS = ["Autor testowy", "Organizacja testowa"];

// The quiz of result.fixture.ts with a description, two authors of no real
// name and the tag of a programme that paid for it.
export const aboutQuizFixture = {
  ...resultSurveyFixture,
  description: ABOUT_QUIZ_DESCRIPTION,
  authors: ABOUT_QUIZ_AUTHORS.map((name, index) => ({
    id: `author-${index + 1}`,
    name,
    description: index === 0 ? "Pomysł i pytania" : null,
    imageUrl: null,
  })),
  tags: ["world", "listing", "funding-fm"],
};
