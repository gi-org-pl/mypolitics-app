import { describe, expect, it } from "vitest";

import { surveyCopySchema } from "./surveyCopy";

describe("surveyCopySchema", () => {
  describe("given a survey of the account", () => {
    it("keeps its status and every other field", () => {
      expect(
        surveyCopySchema.parse({
          status: "DRAFT",
          title: "Quiz",
          questions: [],
        }),
      ).toEqual({ status: "DRAFT", title: "Quiz", questions: [] });
    });
  });

  describe("given an answer without a known status", () => {
    it.each([{}, { status: "OPEN" }, null, []])("fails for %j", (data) => {
      expect(surveyCopySchema.safeParse(data).success).toBe(false);
    });
  });
});
