import type { ContributionStep } from "@/types/results";
import type { Survey } from "@/types/survey";
import { compassQuiz } from "@/utils/running-state/getRunningState.fixtures";
import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";
import { createSurveyCategory } from "@/utils/vitest/survey/createSurveyCategory";

// A compass quiz of three categories in blocks: "a" asks one question of
// each axis, "b" one of the horizontal axis, "c" one that feeds neither. Each
// question's first answer goes to the end pole of its axis and the second to
// the start pole, with weight 1.
export const blockQuiz: Survey = {
  ...compassQuiz,
  categories: ["a", "b", "c"].map((id) => createSurveyCategory(id)),
  questions: [
    createScoredQuestion(
      "q1",
      [
        [1, ["hp"]],
        [1, ["hn"]],
      ],
      { categoryId: "a" },
    ),
    createScoredQuestion(
      "q2",
      [
        [1, ["vp"]],
        [1, ["vn"]],
      ],
      { categoryId: "a" },
    ),
    createScoredQuestion(
      "q3",
      [
        [1, ["hp"]],
        [1, ["hn"]],
      ],
      { categoryId: "b" },
    ),
    createScoredQuestion("q4", [[1, []]], { categoryId: "c" }),
  ],
};

// A step of a path built by hand, for the functions that read a path.
export const createStep = (
  questionNumber: number,
  move: { x: number; y: number },
  overrides: Partial<ContributionStep> = {},
): ContributionStep => ({
  x: 0,
  y: 0,
  questionNumber,
  questionId: `q${questionNumber}`,
  answerId: `q${questionNumber}-a1`,
  feedsCompass: true,
  move,
  ...overrides,
});

export const START: ContributionStep = {
  x: 0,
  y: 0,
  questionNumber: 0,
  feedsCompass: false,
  move: { x: 0, y: 0 },
};
