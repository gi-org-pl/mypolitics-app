import { describe, expect, it } from "vitest";
import { getListingAnswers } from "./getListingAnswers";
import { orientationQuiz } from "./orientation.fixtures";

const [q1, q2, q3] = orientationQuiz.questions;

describe("getListingAnswers()", () => {
  describe("given a question with one answer listing the orientation", () => {
    it("returns that answer", () => {
      expect(getListingAnswers(q1, "left").map(({ id }) => id)).toEqual([
        "q1-a1",
      ]);
    });
  });

  describe("given a question with several answers listing it", () => {
    it("returns all of them, in the order of the question", () => {
      expect(getListingAnswers(q2, "left").map(({ id }) => id)).toEqual([
        "q2-a1",
        "q2-a2",
      ]);
    });
  });

  describe("given a question with no answer listing it", () => {
    it("returns none", () => {
      expect(getListingAnswers(q3, "left")).toEqual([]);
    });
  });
});
