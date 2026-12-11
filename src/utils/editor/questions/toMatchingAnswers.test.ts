import { describe, expect, it } from "vitest";

import type { ListedOrientation } from "@/types/orientation";
import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toMatchingAnswers } from "./toMatchingAnswers";

const orientations = new Map<string, ListedOrientation>([
  [ORIENTATION_A, { id: ORIENTATION_A, name: "Miasto pieszych" }],
  [ORIENTATION_B, { id: ORIENTATION_B, name: "Miasto kierowców" }],
]);

describe("toMatchingAnswers()", () => {
  describe("given answers with effects", () => {
    it("shows each answer with the orientations it supports, in order", () => {
      const [question] = createTestDraft().questions;

      question.answers[1].effects = [
        { orientationId: ORIENTATION_B, weight: 1 },
        { orientationId: ORIENTATION_A, weight: 1 },
      ];

      expect(toMatchingAnswers(question, orientations, "pl")).toEqual([
        {
          id: ANSWER_SCALE,
          text: "Zdecydowanie się zgadzam",
          step: "agree_strongly",
          weight: 2,
          orientations: [orientations.get(ORIENTATION_A)],
        },
        {
          id: ANSWER_CUSTOM,
          text: "To zależy",
          step: null,
          weight: 1,
          orientations: [
            orientations.get(ORIENTATION_B),
            orientations.get(ORIENTATION_A),
          ],
        },
      ]);
    });
  });

  describe("given an effect on an orientation the quiz does not list", () => {
    it("leaves it out", () => {
      const [question] = createTestDraft().questions;

      expect(
        toMatchingAnswers(question, new Map(), "pl").map(
          ({ orientations: each }) => each,
        ),
      ).toEqual([[], []]);
    });
  });
});
