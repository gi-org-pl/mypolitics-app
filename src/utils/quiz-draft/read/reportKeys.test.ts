import { describe, expect, it } from "vitest";

import type { QuizDraftNotice } from "@/types/quiz-draft";

import { reportKeys } from "./reportKeys";

describe("reportKeys()", () => {
  describe("given known keys with valid values", () => {
    it("reports nothing", () => {
      const notices: QuizDraftNotice[] = [];

      reportKeys(
        "orientation",
        {
          config: [{ key: "color", value: "#4E8EAC" }],
          copies: [{ key: "name", lang: "pl", value: "Idea" }],
        },
        "orientations.0",
        notices,
      );

      expect(notices).toEqual([]);
    });
  });

  describe("given an unknown key and a value its key refuses", () => {
    it("reports each one at its key", () => {
      const notices: QuizDraftNotice[] = [];

      reportKeys(
        "orientation",
        {
          config: [
            { key: "badge", value: "x" },
            { key: "color", value: "blue" },
          ],
          copies: [],
        },
        "orientations.0",
        notices,
      );

      expect(notices).toEqual([
        { code: "unknown-key", path: "orientations.0.badge" },
        { code: "invalid-value", path: "orientations.0.color" },
      ]);
    });
  });
});
