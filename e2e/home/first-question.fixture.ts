import { QUESTIONS, surveyFixture } from "../survey/survey.fixture";

// The quiz of the survey tests with the identity quiz's real first question
// in front: its identifier, text and answer identifiers are the ones the home
// page asks (`HOME_FIRST_QUESTION`), so an answer given there is one the
// quiz's session takes.
export const FIRST_QUESTION_TEXT =
  "Rząd powinien promować postawy patriotyczne wśród obywateli.";
const FIRST_QUESTION_ID = "30eb37ca-ba31-4fed-9b36-d9915dcb57f1";
const ANSWER_IDS = [
  "c1646132-3eb5-49ac-8b8d-525bc9177baa",
  "7b59c12a-dbc5-434b-aba8-79bea547d193",
  "75cf6b16-bfce-4b74-baa4-03ea0f7e9a48",
  "94ce6676-e17d-40ea-9e97-dfdc0b35b8eb",
];
const [scaleQuestion, ...otherQuestions] = QUESTIONS;

export const SECOND_QUESTION_TEXT = otherQuestions[0]?.text ?? "";

export const firstQuestionSurveyFixture = {
  ...surveyFixture,
  questions: [
    {
      ...scaleQuestion,
      id: FIRST_QUESTION_ID,
      text: FIRST_QUESTION_TEXT,
      explanation: null,
      possibleAnswers: scaleQuestion?.possibleAnswers.map((answer, index) => ({
        ...answer,
        id: ANSWER_IDS[index],
        questionId: FIRST_QUESTION_ID,
      })),
    },
    ...otherQuestions,
  ],
};
