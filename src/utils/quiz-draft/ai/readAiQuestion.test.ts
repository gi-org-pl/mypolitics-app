import { describe, expect, it } from "vitest";

import { createTestContext, testId } from "./aiReply.fixtures";
import { readAiQuestion } from "./readAiQuestion";

const IDS = { categories: { transport: "c-1" } };

describe("readAiQuestion()", () => {
  describe("given a question with its answers", () => {
    it("answers it with new ids, its category and answers in order", () => {
      expect(
        readAiQuestion(
          {
            id: "q1",
            categoryId: "transport",
            copies: [{ key: "text", value: "Pytanie?" }],
            answers: [
              { copies: [{ key: "text", value: "Tak" }] },
              { copies: [{ key: "text", value: "Nie" }] },
            ],
          },
          2,
          createTestContext(IDS),
        ),
      ).toEqual({
        id: testId(1),
        kind: "single",
        position: 2,
        categoryId: "c-1",
        answers: [
          {
            id: testId(2),
            position: 0,
            effects: [],
            config: [],
            copies: [{ key: "text", lang: "pl", value: "Tak" }],
          },
          {
            id: testId(3),
            position: 1,
            effects: [],
            config: [],
            copies: [{ key: "text", lang: "pl", value: "Nie" }],
          },
        ],
        config: [],
        copies: [{ key: "text", lang: "pl", value: "Pytanie?" }],
      });
    });
  });

  describe("given a question without answers or a category", () => {
    it("answers it with none", () => {
      expect(readAiQuestion({}, 0, createTestContext())).toMatchObject({
        categoryId: null,
        answers: [],
      });
    });
  });

  describe("given a question the reader refuses", () => {
    it.each([
      [
        "a kind the editor does not know",
        { kind: "multiple" },
        { code: "unknown-value", field: "kind", value: "multiple" },
      ],
      [
        "a category the reply does not have",
        { categoryId: "budzet" },
        { code: "unknown-category", field: "categoryId", value: "budzet" },
      ],
      [
        "answers that are not a list",
        { answers: "Tak, Nie" },
        { code: "invalid-field", field: "answers", value: "Tak, Nie" },
      ],
    ])("reports %s", (_, question, problem) => {
      const context = createTestContext(IDS);

      readAiQuestion(question, 1, context);

      expect(context.problems).toEqual([
        { place: { list: "questions", index: 1 }, ...problem },
      ]);
    });
  });

  describe("given something that is not an object", () => {
    it("answers nothing", () => {
      expect(readAiQuestion(null, 0, createTestContext())).toBeUndefined();
    });
  });
});
