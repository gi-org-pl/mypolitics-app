import { describe, expect, it } from "vitest";

import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";
import type { AnswerDraft, QuestionDraft } from "@/types/quiz-draft";

import { toQuestionRequest } from "./toQuestionRequest";

const ORIENTATION_A = "00000000-0000-4000-8000-0000000000a1";
const ORIENTATION_B = "00000000-0000-4000-8000-0000000000b1";
const CATEGORY_ID = "00000000-0000-4000-8000-0000000000c1";
const languages = { default: "pl", supported: ["pl", "en"] };
const BASE = NO_SURVEY_API_FEATURES;
const FULL = { orientationTypes: true, editorKeys: true };

const answer = (
  id: string,
  config: AnswerDraft["config"],
  copies: AnswerDraft["copies"] = [],
  effects: AnswerDraft["effects"] = [],
): AnswerDraft => ({ id, position: 0, effects, config, copies });

const question = (overrides: Partial<QuestionDraft> = {}): QuestionDraft => ({
  id: "00000000-0000-4000-8000-0000000000d1",
  kind: "single",
  position: 0,
  categoryId: CATEGORY_ID,
  config: [],
  copies: [
    { key: "text", lang: "pl", value: "Pytanie?" },
    { key: "text", lang: "en", value: "Question?" },
  ],
  answers: [],
  ...overrides,
});

describe("toQuestionRequest()", () => {
  describe("given a question whose every answer has a step", () => {
    const request = toQuestionRequest(
      question({
        copies: [
          { key: "text", lang: "pl", value: "Pytanie?" },
          { key: "explanation", lang: "pl", value: "Wyjaśnienie" },
        ],
        answers: [
          answer(
            "e1",
            [
              { key: "step", value: "agree_strongly" },
              { key: "weight", value: 3 },
            ],
            [{ key: "text", lang: "pl", value: "Zdecydowanie się zgadzam" }],
            [
              { orientationId: ORIENTATION_A, weight: 3 },
              { orientationId: ORIENTATION_B, weight: 3 },
              { orientationId: ORIENTATION_A, weight: 3 },
            ],
          ),
          answer("e2", [{ key: "step", value: "disagree" }]),
        ],
      }),
      languages,
      true,
      BASE,
    );

    it("is a scale question whose answers carry their weight, orientations and their steps' wordings", () => {
      expect(request).toEqual({
        categoryId: CATEGORY_ID,
        text: { pl: "Pytanie?", en: "Pytanie?" },
        explanation: { pl: "Wyjaśnienie", en: "Wyjaśnienie" },
        answerType: "AGREE_OR_DISAGREE",
        possibleAnswers: [
          {
            text: { pl: "Zdecydowanie za", en: "Strongly agree" },
            weight: 3,
            orientationIds: [ORIENTATION_A, ORIENTATION_B],
          },
          {
            text: { pl: "Częściowo przeciw", en: "Disagree" },
            weight: 1,
            orientationIds: [],
          },
        ],
      });
    });
  });

  describe("given a scale question, when the API has the editor's lists", () => {
    const request = toQuestionRequest(
      question({
        answers: [
          answer(
            "e1",
            [
              { key: "step", value: "agree_strongly" },
              { key: "weight", value: 3 },
            ],
            [{ key: "text", lang: "pl", value: "Bardzo tak" }],
            [{ orientationId: ORIENTATION_A, weight: 3 }],
          ),
          answer("e2", [{ key: "step", value: "disagree" }]),
        ],
      }),
      languages,
      true,
      FULL,
    );

    it("keeps each answer's own text and its step in the answer's list", () => {
      expect(request.answerType).toBe("AGREE_OR_DISAGREE");
      expect(request.possibleAnswers).toEqual([
        {
          text: { pl: "Bardzo tak", en: "Strongly agree" },
          weight: 3,
          orientationIds: [ORIENTATION_A],
          config: [{ key: "step", value: "agree_strongly" }],
          copies: [],
        },
        {
          text: { pl: "Częściowo przeciw", en: "Disagree" },
          weight: 1,
          orientationIds: [],
          config: [{ key: "step", value: "disagree" }],
          copies: [],
        },
      ]);
    });

    it("sends the question's own lists, without the texts it has fields for", () => {
      expect(request.config).toEqual([]);
      expect(request.copies).toEqual([]);
    });
  });

  describe("given a question with a custom answer among the steps", () => {
    it("keeps the stepped answer's own text", () => {
      const request = toQuestionRequest(
        question({
          answers: [
            answer(
              "e1",
              [{ key: "step", value: "agree" }],
              [{ key: "text", lang: "pl", value: "Zgadzam się" }],
            ),
            answer("e2", [], [{ key: "text", lang: "pl", value: "Nie wiem" }]),
          ],
        }),
        languages,
        true,
        BASE,
      );

      expect(request.possibleAnswers.map(({ text }) => text)).toEqual([
        { pl: "Zgadzam się", en: "Agree" },
        { pl: "Nie wiem", en: "Nie wiem" },
      ]);
    });

    it("is a question of one of many answers", () => {
      expect(
        toQuestionRequest(
          question({
            answers: [
              answer("e1", [{ key: "step", value: "agree" }]),
              answer(
                "e2",
                [],
                [{ key: "text", lang: "pl", value: "Nie wiem" }],
              ),
            ],
          }),
          languages,
          true,
          BASE,
        ).answerType,
      ).toBe("ONE_OF_MANY");
    });
  });

  describe("given a question with no answers", () => {
    it("is a question of one of many answers", () => {
      expect(
        toQuestionRequest(question(), languages, true, BASE).answerType,
      ).toBe("ONE_OF_MANY");
    });
  });

  describe("given a quiz whose categories are not sent", () => {
    it("names no category, and no explanation it does not have", () => {
      const request = toQuestionRequest(question(), languages, false, BASE);

      expect(request).not.toHaveProperty("categoryId");
      expect(request).not.toHaveProperty("explanation");
    });
  });

  describe("given a question in no category", () => {
    it("names no category", () => {
      expect(
        toQuestionRequest(
          question({ categoryId: null }),
          languages,
          true,
          BASE,
        ),
      ).not.toHaveProperty("categoryId");
    });
  });
});
