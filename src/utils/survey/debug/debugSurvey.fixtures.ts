import type { Survey } from "@/types/survey";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { createScoredQuestion } from "@/utils/vitest/survey/createScoredQuestion";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

// A quiz for the tests of the debug tools: three orientations, a header that
// names all three and one axis from the left to the right.
//
//   q1, q2  scale         a1 left x2   a2 left x1   a3 right x1   a4 right x2
//   q3      one of many   a1 left and right x1     a2 centre x1
const SCALE: [number, string[]][] = [
  [2, ["left"]],
  [1, ["left"]],
  [1, ["right"]],
  [2, ["right"]],
];

export const debugSurvey: Survey = createSurvey({
  id: "debug-survey",
  orientations: [
    createOrientation("left", "Lewica"),
    createOrientation("right", "Prawica"),
    createOrientation("centre", "Centrum"),
  ],
  axes: [createSurveyAxis("axis", ["left"], ["right"])],
  questions: [
    createScoredQuestion("q1", SCALE, { categoryId: "economy" }),
    createScoredQuestion("q2", SCALE, { categoryId: "economy" }),
    createScoredQuestion(
      "q3",
      [
        [1, ["left", "right"]],
        [1, ["centre"]],
      ],
      { categoryId: "ecology", answerType: "one-of-many" },
    ),
  ],
  resultModules: [
    createResultModule("header", "header", {
      orientationIds: ["left", "right", "centre"],
    }),
  ],
});
