import { describe, expect, it } from "vitest";

import {
  QUIZ_SPECIAL_TAG_OPTIONS,
  QUIZ_SPECIAL_TAGS,
  QUIZ_TAG_OPTIONS,
  QUIZ_TAGS,
} from "./quiz-tags";

// The tags the API takes: lower-case after its trimming, up to 32
// characters, letters and digits with single spaces or hyphens between them.
const API_TAG_PATTERN = /^[\p{L}\p{N}]+(?:[ -][\p{L}\p{N}]+)*$/u;

describe("QUIZ_TAGS", () => {
  describe("given every tag of the dictionary", () => {
    it("has an id the API stores as it is", () => {
      for (const id of Object.keys(QUIZ_TAGS)) {
        expect(id).toMatch(API_TAG_PATTERN);
        expect(id).toBe(id.toLowerCase());
        expect(id.length).toBeLessThanOrEqual(32);
      }
    });
  });
});

describe("QUIZ_SPECIAL_TAGS", () => {
  describe("given every special tag", () => {
    it("has an id the API stores as it is, that no topic uses", () => {
      for (const id of Object.keys(QUIZ_SPECIAL_TAGS)) {
        expect(id).toMatch(API_TAG_PATTERN);
        expect(id).toBe(id.toLowerCase());
        expect(id.length).toBeLessThanOrEqual(32);
        expect(QUIZ_TAGS).not.toHaveProperty([id]);
      }
    });
  });

  describe("given the dictionary of special tags", () => {
    it("has the places of the app, the two groups of the educational section, the survey of a study and the quizzes without it", () => {
      expect(Object.keys(QUIZ_SPECIAL_TAGS)).toEqual([
        "featured",
        "hero",
        "listing",
        "edu-programme",
        "edu-partner",
        "research-probe",
        "no-research-probe",
      ]);
    });
  });

  describe("given the options of the special tags", () => {
    it("offers each once, apart from the topics", () => {
      expect(QUIZ_SPECIAL_TAG_OPTIONS.map(({ value }) => value)).toEqual(
        Object.keys(QUIZ_SPECIAL_TAGS),
      );
      expect(QUIZ_TAG_OPTIONS.map(({ value }) => value)).not.toContain(
        "featured",
      );
    });
  });
});

describe("QUIZ_TAG_OPTIONS", () => {
  describe("given the dictionary", () => {
    it("offers every tag once, in its order, with its name", () => {
      expect(QUIZ_TAG_OPTIONS.map(({ value }) => value)).toEqual(
        Object.keys(QUIZ_TAGS),
      );
      expect(Object.keys(QUIZ_TAGS)).toEqual([
        "elections",
        "politics",
        "history",
        "world",
        "entertainment",
      ]);
      expect(QUIZ_TAG_OPTIONS[0]).toEqual({
        value: "elections",
        ...QUIZ_TAGS.elections,
      });
    });
  });
});
