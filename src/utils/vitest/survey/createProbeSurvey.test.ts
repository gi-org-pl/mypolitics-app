import { describe, expect, it } from "vitest";

import { createSession } from "@/utils/survey/session/createSession";

import { createProbeSurvey } from "./createProbeSurvey";

describe("createProbeSurvey()", () => {
  describe("given no overrides", () => {
    it("builds a tagged survey that starts with its questions", () => {
      const probe = createProbeSurvey();

      expect(probe.tags).toEqual(["research-probe"]);
      expect(probe.questions.map(({ id }) => id)).toEqual(["p1", "p2", "p3"]);
      expect(createSession(probe).phase).toBe("questions");
    });
  });

  describe("given overrides", () => {
    it("puts them over the base survey", () => {
      expect(createProbeSurvey({ id: "other" }).id).toBe("other");
    });
  });
});
