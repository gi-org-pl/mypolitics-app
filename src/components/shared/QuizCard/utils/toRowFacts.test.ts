import { describe, expect, it } from "vitest";

import type { QuizCatalogueFact } from "@/types/quiz-catalogue";
import { toRowFacts } from "./toRowFacts";

const fact = (key: QuizCatalogueFact["key"]): QuizCatalogueFact => ({
  key,
  icon: `/${key}.svg`,
  label: key,
  accessibleLabel: key,
});

const keys = (facts: QuizCatalogueFact[]) => facts.map(({ key }) => key);

describe("toRowFacts()", () => {
  describe("given the questions, the takers and the time", () => {
    it("leaves the takers out", () => {
      expect(
        keys(toRowFacts([fact("questions"), fact("takers"), fact("time")])),
      ).toEqual(["questions", "time"]);
    });
  });

  describe("given only one fact besides the takers", () => {
    it("keeps the takers", () => {
      expect(keys(toRowFacts([fact("questions"), fact("takers")]))).toEqual([
        "questions",
        "takers",
      ]);
    });
  });
});
