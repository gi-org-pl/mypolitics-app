import { describe, expect, it } from "vitest";

import { getRunningCompass } from "@/utils/running-state/compass/getRunningCompass";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { findQuizSlug } from "@/utils/survey/findQuizSlug";

import { FEATURED_QUIZ, HOME_FIRST_QUESTION, HOME_QUIZZES } from "./home";

describe("FEATURED_QUIZ", () => {
  it("is a quiz the app has a page for, so the first card of home leads to one", () => {
    expect(findQuizSlug(FEATURED_QUIZ.id)).toBe("mypolitics");
  });
});

describe("HOME_QUIZZES", () => {
  it("names each quiz by a slug: lowercase words joined by hyphens", () => {
    for (const quiz of HOME_QUIZZES) {
      expect(quiz.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });
});

describe("HOME_FIRST_QUESTION", () => {
  const [firstQuestion] = identityQuiz.questions;

  it("is the identity quiz's first question, with its answers in the quiz's order", () => {
    expect(HOME_FIRST_QUESTION.questionId).toBe(firstQuestion?.id);
    expect(HOME_FIRST_QUESTION.answers.map(({ id }) => id)).toEqual(
      firstQuestion?.possibleAnswers.map(({ id }) => id),
    );
  });

  it("has answers that leave the dot at the centre of the compass, which the home page draws", () => {
    for (const { id } of HOME_FIRST_QUESTION.answers) {
      const done = getDoneQuestions(identityQuiz, [
        { questionId: HOME_FIRST_QUESTION.questionId, answerId: id },
      ]);

      expect(getRunningCompass(identityQuiz, done, [])?.trail).toEqual([]);
    }
  });
});
