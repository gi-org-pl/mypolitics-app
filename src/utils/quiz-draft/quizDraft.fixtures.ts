import type { QuizDraft } from "@/types/quiz-draft";

// A small, valid quiz draft for tests: two orientations on one regular axis,
// one category, one question with a scale answer and a custom answer, and a
// header module.
export const DRAFT_ID = "00000000-0000-4000-8000-000000000001";
export const ORIENTATION_A = "00000000-0000-4000-8000-0000000000a1";
export const ORIENTATION_B = "00000000-0000-4000-8000-0000000000b1";
export const CATEGORY_ID = "00000000-0000-4000-8000-0000000000c1";
export const QUESTION_ID = "00000000-0000-4000-8000-0000000000d1";
export const ANSWER_SCALE = "00000000-0000-4000-8000-0000000000e1";
export const ANSWER_CUSTOM = "00000000-0000-4000-8000-0000000000e2";
export const AXIS_ID = "00000000-0000-4000-8000-0000000000f1";
export const MODULE_ID = "00000000-0000-4000-8000-000000000101";

export const createTestDraft = (): QuizDraft => ({
  schemaVersion: 1,
  id: DRAFT_ID,
  revision: 0,
  status: "draft",
  languages: { default: "pl", supported: ["pl"] },
  config: [],
  copies: [{ key: "title", lang: "pl", value: "Jakie miasto chcesz?" }],
  assets: [],
  orientations: [
    {
      id: ORIENTATION_A,
      kind: "idea",
      position: 0,
      linkedOrientationIds: [],
      config: [{ key: "color", value: "#4E8EAC" }],
      copies: [{ key: "name", lang: "pl", value: "Miasto pieszych" }],
    },
    {
      id: ORIENTATION_B,
      kind: "idea",
      position: 1,
      linkedOrientationIds: [],
      config: [],
      copies: [{ key: "name", lang: "pl", value: "Miasto kierowców" }],
    },
  ],
  categories: [
    {
      id: CATEGORY_ID,
      position: 0,
      config: [],
      copies: [{ key: "name", lang: "pl", value: "Transport" }],
    },
  ],
  questions: [
    {
      id: QUESTION_ID,
      kind: "single",
      position: 0,
      categoryId: CATEGORY_ID,
      config: [],
      copies: [{ key: "text", lang: "pl", value: "Centrum bez samochodów?" }],
      answers: [
        {
          id: ANSWER_SCALE,
          position: 0,
          effects: [{ orientationId: ORIENTATION_A, weight: 2 }],
          config: [
            { key: "step", value: "agree_strongly" },
            { key: "weight", value: 2 },
          ],
          copies: [
            { key: "text", lang: "pl", value: "Zdecydowanie się zgadzam" },
          ],
        },
        {
          id: ANSWER_CUSTOM,
          position: 1,
          effects: [],
          config: [],
          copies: [{ key: "text", lang: "pl", value: "To zależy" }],
        },
      ],
    },
  ],
  axes: [
    {
      id: AXIS_ID,
      kind: "regular",
      position: 0,
      categoryId: CATEGORY_ID,
      sides: { start: [ORIENTATION_A], end: [ORIENTATION_B] },
      config: [],
      copies: [{ key: "name", lang: "pl", value: "Transport" }],
    },
  ],
  resultModules: [
    {
      id: MODULE_ID,
      type: "header",
      position: 0,
      column: "start",
      orientationIds: [ORIENTATION_A, ORIENTATION_B],
      axisIds: [],
      values: [],
    },
  ],
});

// The test quiz with enough questions to be sent for review.
export const createReadyDraft = (): QuizDraft => {
  const draft = createTestDraft();
  const [question] = draft.questions;

  draft.questions = [0, 1, 2].map((position) => ({
    ...question,
    id: `00000000-0000-4000-8000-00000000070${position}`,
    position,
    answers: question.answers.map((answer, index) => ({
      ...answer,
      id: `00000000-0000-4000-8000-0000000007${position}${index}`,
    })),
  }));

  return draft;
};
