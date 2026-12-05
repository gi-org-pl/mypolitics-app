import type { QuizBundle } from "@/services/api/schemas/quizBundle";
import {
  LEGACY_IDS,
  legacyQuizFiles,
  MOCK_IDS,
} from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";
import { toQuizBundle } from "@/services/api/utils/quiz-bundle/toQuizBundle";
import type { MockedQuizSource } from "@/types/quiz-mock";

// The upload bundle of the small quiz of the legacy fixtures, with a list of
// two result sections: a header over its two poles and the axis, with texts
// in Polish and English.
export const quizBundle: QuizBundle = toQuizBundle(legacyQuizFiles, [
  {
    id: "e7a3dbe2-b263-444a-b686-f7c801c17879",
    type: "header",
    position: 0,
    orientationIds: [MOCK_IDS.left, MOCK_IDS.right],
    copies: [{ key: "label.link", value: { pl: "Program", en: "Programme" } }],
  },
  {
    id: "34247794-ee0f-451b-9e48-b8685067c8de",
    type: "single_axis",
    position: 1,
    column: "end",
    axisIds: [MOCK_IDS.axis],
    config: [{ key: "marker", value: 50 }],
    copies: [{ key: "description", value: { pl: "Oś", en: "Axis" } }],
  },
]);

// The identifiers the mock gives the two sections.
export const MOCK_SECTION_IDS = [
  "606d83eb-9e9c-4380-8006-447f27000100",
  "606d83eb-9e9c-4380-8006-447f27000101",
];

export const mockedQuizSource: MockedQuizSource = {
  legacySurveyId: LEGACY_IDS.survey,
  load: async () => quizBundle,
};
