import { describe, expect, it } from "vitest";

import {
  ANSWER_CUSTOM,
  ANSWER_SCALE,
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { setCopyValue } from "./setCopyValue";

describe("setCopyValue()", () => {
  describe("given a known text key", () => {
    it("writes the text in that language, replacing the stored one", () => {
      const draft = setCopyValue(
        createTestDraft(),
        { entity: "quiz" },
        "title",
        "pl",
        "Nowy tytuł",
      );

      expect(draft.copies).toEqual([
        { key: "title", lang: "pl", value: "Nowy tytuł" },
      ]);
    });

    it("keeps the texts of other languages", () => {
      const draft = setCopyValue(
        createTestDraft(),
        { entity: "quiz" },
        "title",
        "en",
        "Title",
      );

      expect(draft.copies).toHaveLength(2);
    });
  });

  describe("given a text over the key's limit, an unknown key or a setting key", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(
        setCopyValue(base, { entity: "quiz" }, "title", "pl", "a".repeat(121)),
      ).toBe(base);
      expect(setCopyValue(base, { entity: "quiz" }, "motto", "pl", "x")).toBe(
        base,
      );
      expect(
        setCopyValue(
          base,
          { entity: "orientation", id: ORIENTATION_A },
          "color",
          "pl",
          "#000000",
        ),
      ).toBe(base);
    });
  });
});
