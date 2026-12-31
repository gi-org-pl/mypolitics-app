import { singleCategorySurveyFixture } from "./survey-single-category.fixture";

// The steps of a scale in the order of its answers, as the API names them.
const SCALE_TYPES = [
  "STRONGLY_AGREE",
  "AGREE",
  "DISAGREE",
  "STRONGLY_DISAGREE",
];

// The quiz of `survey-single-category.fixture.ts` with the icons of the scale
// chosen for the answers of its scales, as the API sends them.
export const swipeSurveyFixture = {
  ...singleCategorySurveyFixture,
  questions: singleCategorySurveyFixture.questions.map((question) => ({
    ...question,
    possibleAnswers: question.possibleAnswers.map((answer, place) => ({
      ...answer,
      type:
        question.answerType === "AGREE_OR_DISAGREE"
          ? SCALE_TYPES[place]
          : "CUSTOM",
    })),
  })),
};
