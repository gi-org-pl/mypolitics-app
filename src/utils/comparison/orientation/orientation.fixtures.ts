import type { Survey } from "@/types/survey";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

// A quiz for comparing with an orientation. Each answer is its weight and the
// orientations it lists.
//
//         a1             a2            a3
//   q1    1 left         1 right
//   q2    2 left         1 left        1 right
//   q3    1 right
//
// "left" has answers to q1 and q2 (two answers to q2), none to q3.
const questions = [
  createScoredQuestion("q1", [
    [1, ["left"]],
    [1, ["right"]],
  ]),
  createScoredQuestion("q2", [
    [2, ["left"]],
    [1, ["left"]],
    [1, ["right"]],
  ]),
  createScoredQuestion("q3", [[1, ["right"]]]),
];

const orientations = [createOrientation("left"), createOrientation("right")];

export const orientationQuiz: Survey = createSurvey({
  orientations,
  questions,
});

// The same quiz without q3: "left" has answers to every question.
export const coveredQuiz: Survey = createSurvey({
  orientations,
  questions: questions.slice(0, 2),
});
