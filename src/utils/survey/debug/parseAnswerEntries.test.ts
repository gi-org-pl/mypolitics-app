import { describe, expect, it } from "vitest";

import { parseAnswerEntries } from "./parseAnswerEntries";

const ENTRIES = [{ questionId: "q1", answerId: "q1-a1" }, { questionId: "q2" }];

describe("parseAnswerEntries()", () => {
  describe("given a copy of the answers", () => {
    it("reads its entries", () => {
      expect(
        parseAnswerEntries(
          JSON.stringify({ surveyId: "survey", answers: ENTRIES }),
        ),
      ).toEqual(ENTRIES);
    });
  });

  describe("given a bare list of entries", () => {
    it("reads it", () => {
      expect(parseAnswerEntries(JSON.stringify(ENTRIES))).toEqual(ENTRIES);
    });
  });

  describe("given an entry with more fields", () => {
    it("keeps only the question and the answer", () => {
      expect(
        parseAnswerEntries(
          JSON.stringify([{ questionId: "q1", answerId: "a", extra: 1 }]),
        ),
      ).toEqual([{ questionId: "q1", answerId: "a" }]);
    });
  });

  describe("given a text that holds no answers", () => {
    it.each([
      "",
      "not json",
      "{}",
      JSON.stringify({ answers: [{ answerId: "a" }] }),
      JSON.stringify([{ questionId: 1 }]),
      "null",
    ])("reads nothing from %j", (text) => {
      expect(parseAnswerEntries(text)).toBeUndefined();
    });
  });
});
