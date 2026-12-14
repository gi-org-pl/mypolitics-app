import { describe, expect, it } from "vitest";

import { toCopyFingerprint } from "./toCopyFingerprint";

const survey = {
  title: "Quiz",
  description: "",
  status: "DRAFT",
  questions: [
    { id: "q2", position: 1, text: "B", possibleAnswers: [] },
    { id: "q1", position: 0, text: "A", possibleAnswers: [] },
  ],
  orientations: [{ id: "o1", generalName: "{}" }],
};
const sections = [{ id: "r1", type: "header", position: 0 }];

describe("toCopyFingerprint()", () => {
  describe("given the same content", () => {
    it("gives the same fingerprint whatever the order of items and keys", () => {
      expect(toCopyFingerprint(survey, sections)).toBe(
        toCopyFingerprint(
          {
            orientations: survey.orientations,
            questions: [...survey.questions].reverse(),
            description: "",
            title: "Quiz",
          },
          sections,
        ),
      );
    });

    it("leaves out what changes without the content", () => {
      expect(toCopyFingerprint(survey, sections)).toBe(
        toCopyFingerprint(
          {
            ...survey,
            status: "BACK_FOR_FIXES",
            reviewNote: "Popraw",
            tags: ["a"],
            createdAt: "2026-12-14",
          },
          sections,
        ),
      );
    });
  });

  describe("given a change of the content", () => {
    it.each([
      ["the title", { ...survey, title: "Quiz 2" }, sections],
      [
        "a question",
        {
          ...survey,
          questions: [
            { id: "q3", position: 0, text: "A", possibleAnswers: [] },
          ],
        },
        sections,
      ],
      [
        "the order of the questions",
        {
          ...survey,
          questions: [
            { id: "q2", position: 0, text: "B", possibleAnswers: [] },
            { id: "q1", position: 1, text: "A", possibleAnswers: [] },
          ],
        },
        sections,
      ],
      ["a result section", survey, [{ id: "r2", type: "header", position: 0 }]],
    ])("gives another fingerprint for %s", (_, changed, changedSections) => {
      expect(toCopyFingerprint(changed, changedSections)).not.toBe(
        toCopyFingerprint(survey, sections),
      );
    });
  });

  describe("given lists of values without ids", () => {
    it("keeps their order", () => {
      expect(
        toCopyFingerprint({ supportedLanguages: ["pl", "en"] }, []),
      ).not.toBe(toCopyFingerprint({ supportedLanguages: ["en", "pl"] }, []));
    });
  });
});
