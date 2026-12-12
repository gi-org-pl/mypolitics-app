import { describe, expect, it } from "vitest";

import { QUIZ_CATALOGUE } from "@/constants/quiz-catalogue";

import { toQuizApiTags } from "./toQuizApiTags";

describe("toQuizApiTags()", () => {
  describe("given a quiz with topics and a special tag", () => {
    it("lists the topics, then the special tag", () => {
      expect(
        toQuizApiTags({
          tags: ["elections", "politics"],
          specialTags: ["featured"],
        }),
      ).toEqual(["elections", "politics", "featured"]);
    });
  });

  describe("given a quiz with no special tag", () => {
    it("lists its topics", () => {
      expect(toQuizApiTags({ tags: ["history"] })).toEqual(["history"]);
    });
  });

  describe("given the catalogue", () => {
    it("gives every quiz tags within the API's limit", () => {
      for (const quiz of QUIZ_CATALOGUE) {
        expect(toQuizApiTags(quiz).length).toBeLessThanOrEqual(10);
      }
    });
  });
});
