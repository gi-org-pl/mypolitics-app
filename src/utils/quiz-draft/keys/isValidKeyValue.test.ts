import { describe, expect, it } from "vitest";

import { QUIZ_DRAFT_KEYS } from "@/constants/quiz-draft";

import { isValidKeyValue } from "./isValidKeyValue";

const { orientation, quiz, category, answer } = QUIZ_DRAFT_KEYS;

describe("isValidKeyValue()", () => {
  describe("given a boolean key", () => {
    it("accepts true and false only", () => {
      expect(isValidKeyValue(orientation.hidden, true)).toBe(true);
      expect(isValidKeyValue(orientation.hidden, "true")).toBe(false);
    });
  });

  describe("given a positive number key", () => {
    it("accepts any positive number, also outside the presets", () => {
      expect(isValidKeyValue(category.importance, 1.25)).toBe(true);
      expect(isValidKeyValue(answer.weight, 6)).toBe(true);
    });

    it("refuses zero, negatives, infinity and text", () => {
      expect(isValidKeyValue(answer.weight, 0)).toBe(false);
      expect(isValidKeyValue(answer.weight, -1)).toBe(false);
      expect(isValidKeyValue(answer.weight, Number.POSITIVE_INFINITY)).toBe(
        false,
      );
      expect(isValidKeyValue(answer.weight, "2")).toBe(false);
    });
  });

  describe("given a choice key", () => {
    it("accepts its options only", () => {
      expect(isValidKeyValue(answer.step, "agree")).toBe(true);
      expect(isValidKeyValue(answer.step, "neutral")).toBe(false);
    });

    it("accepts nothing when the key lists no options", () => {
      expect(isValidKeyValue({ list: "config", kind: "choice" }, "a")).toBe(
        false,
      );
    });
  });

  describe("given a colour key", () => {
    it("accepts #RRGGBB and an id of the palette only", () => {
      expect(isValidKeyValue(orientation.color, "#4E8EAC")).toBe(true);
      expect(isValidKeyValue(orientation.color, "#fff")).toBe(false);
      expect(isValidKeyValue(orientation.color, "blue")).toBe(false);
      expect(isValidKeyValue(orientation.color, 1)).toBe(true);
      expect(isValidKeyValue(orientation.color, 45)).toBe(true);
      expect(isValidKeyValue(orientation.color, 46)).toBe(false);
      expect(isValidKeyValue(orientation.color, 0)).toBe(false);
      expect(isValidKeyValue(orientation.color, 2.5)).toBe(false);
    });
  });

  describe("given an address key", () => {
    it("accepts https addresses only", () => {
      expect(isValidKeyValue(orientation.website, "https://example.org")).toBe(
        true,
      );
      expect(isValidKeyValue(orientation.website, "http://example.org")).toBe(
        false,
      );
      expect(isValidKeyValue(orientation.website, "https://example")).toBe(
        false,
      );
      expect(isValidKeyValue(orientation.website, "not an address")).toBe(
        false,
      );
      expect(isValidKeyValue(orientation.website, 1)).toBe(false);
    });
  });

  describe("given an asset key", () => {
    it("accepts a non-blank identifier", () => {
      expect(isValidKeyValue(quiz["image.banner"], "asset-1")).toBe(true);
      expect(isValidKeyValue(quiz["image.banner"], " ")).toBe(false);
      expect(isValidKeyValue(quiz["image.banner"], false)).toBe(false);
    });
  });

  describe("given a text key with a length limit", () => {
    it("accepts text up to the limit", () => {
      expect(isValidKeyValue(quiz.title, "a".repeat(120))).toBe(true);
      expect(isValidKeyValue(quiz.title, "a".repeat(121))).toBe(false);
    });
  });

  describe("given a text or Markdown key without a limit", () => {
    it("accepts any text and refuses other values", () => {
      expect(isValidKeyValue(quiz.description, "**Sześć pytań**")).toBe(true);
      expect(isValidKeyValue(orientation.name, "")).toBe(true);
      expect(isValidKeyValue(orientation.name, 3)).toBe(false);
    });
  });
});
