import { describe, expect, it } from "vitest";

import type { AiReplyProblem } from "@/types/ai-authoring";

import { readAiLanguages } from "./readAiLanguages";

const POLISH = { default: "pl", supported: ["pl"] };

describe("readAiLanguages()", () => {
  describe("given no languages", () => {
    it("answers Polish", () => {
      expect(readAiLanguages(undefined, [])).toEqual(POLISH);
    });
  });

  describe("given languages the editor offers", () => {
    it("answers them, the main one first", () => {
      expect(
        readAiLanguages({ default: "en", supported: ["pl", "en"] }, []),
      ).toEqual({ default: "en", supported: ["en", "pl"] });
    });

    it("answers the main one alone when none are listed", () => {
      expect(readAiLanguages({ default: "uk" }, [])).toEqual({
        default: "uk",
        supported: ["uk"],
      });
    });
  });

  describe("given a language the editor does not offer", () => {
    it("reports it and answers Polish", () => {
      const problems: AiReplyProblem[] = [];

      expect(
        readAiLanguages({ default: "pl", supported: ["pl", "fr"] }, problems),
      ).toEqual(POLISH);
      expect(problems).toEqual([
        { code: "unknown-value", field: "languages", value: "fr" },
      ]);
    });
  });

  describe("given languages of another shape", () => {
    it.each([
      ["a text", "pl"],
      ["no main language", { supported: ["pl"] }],
      ["a list of numbers", { default: "pl", supported: [1] }],
    ])("reports %s and answers Polish", (_, value) => {
      const problems: AiReplyProblem[] = [];

      expect(readAiLanguages(value, problems)).toEqual(POLISH);
      expect(problems[0]).toMatchObject({
        code: "invalid-field",
        field: "languages",
      });
    });
  });
});
