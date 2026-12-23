import { describe, expect, it } from "vitest";

import { splitNumberRanges } from "./splitNumberRanges";

describe("splitNumberRanges()", () => {
  describe("given a range of years", () => {
    it("gives the range as the second part, and all of the text", () => {
      const text = "na lata 2018–2030 PROO";
      const parts = splitNumberRanges(text);

      expect(parts).toEqual(["na lata ", "2018–2030", " PROO"]);
      expect(parts.join("")).toBe(text);
    });
  });

  describe("given a dash between words", () => {
    it("leaves the text whole", () => {
      expect(splitNumberRanges("Wolności – Centrum")).toEqual([
        "Wolności – Centrum",
      ]);
    });
  });
});
