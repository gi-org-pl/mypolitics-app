import { describe, expect, it } from "vitest";

import { getLongestWordWidth } from "./getLongestWordWidth";

describe("getLongestWordWidth()", () => {
  describe("given one word", () => {
    // The second value is the width a browser draws the word at, in ems.
    it.each([
      ["Tożsamościowy", 8.25],
      ["Młodzieżowy", 6.59],
      ["Międzynarodowy", 8.87],
      ["Odpowiedzialność", 9.48],
      ["Socjaldemokratyczny", 11.29],
      ["Konstytucjonalistyczny", 12.17],
    ])("is as wide as %s is drawn, or up to a tenth wider", (word, drawn) => {
      expect(getLongestWordWidth(word)).toBeGreaterThanOrEqual(drawn);
      expect(getLongestWordWidth(word)).toBeLessThan(drawn * 1.1);
    });

    it("counts a letter with a diacritic as the one without it", () => {
      expect(getLongestWordWidth("żółć")).toBe(getLongestWordWidth("zołc"));
    });

    it("counts capitals as wider than small letters", () => {
      expect(getLongestWordWidth("PROGRAM")).toBeGreaterThan(
        getLongestWordWidth("program"),
      );
    });

    it("counts a character it does not know as wider than any letter", () => {
      expect(getLongestWordWidth("ж")).toBeGreaterThan(
        getLongestWordWidth("W"),
      );
    });
  });

  describe("given several words", () => {
    it("is the width of the longest one", () => {
      expect(getLongestWordWidth("Quiz Tożsamościowy")).toBe(
        getLongestWordWidth("Tożsamościowy"),
      );
    });

    it("splits after a hyphen, which counts with the part it ends", () => {
      expect(getLongestWordWidth("Samorządowo-rządowy")).toBe(
        getLongestWordWidth("Samorządowo-"),
      );
    });

    it("keeps words with a non-breaking space between them together", () => {
      expect(getLongestWordWidth("w\u00a0kraju")).toBeGreaterThan(
        getLongestWordWidth("w kraju"),
      );
    });
  });

  describe("given no word", () => {
    it("is zero", () => {
      expect(getLongestWordWidth("")).toBe(0);
      expect(getLongestWordWidth(" \n ")).toBe(0);
    });
  });
});
