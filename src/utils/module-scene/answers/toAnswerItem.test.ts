import { describe, expect, it } from "vitest";

import { toAnswerItem } from "./toAnswerItem";

const ANSWER = {
  questionId: "park",
  thesis: "W każdej dzielnicy powinien być park.",
  answer: "Zdecydowanie za",
  kind: "strongly-agree",
  points: 2,
  maximum: 2,
} as const;

describe("toAnswerItem()", () => {
  describe("given an answer and what it gave", () => {
    it("returns the row of the list", () => {
      expect(toAnswerItem(ANSWER, "2 pkt")).toEqual({
        id: "park",
        thesis: "W każdej dzielnicy powinien być park.",
        answer: "Zdecydowanie za",
        kind: "strongly-agree",
        effect: "2 pkt",
      });
    });
  });
});
