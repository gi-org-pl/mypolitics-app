import { describe, expect, it } from "vitest";

import { legalFrontMatterSchema } from "./legalFrontMatterSchema";

const FIELDS = {
  title: "Regulamin serwisu",
  description:
    "Regulamin serwisu myPolitics: zasady korzystania z serwisu i prawa użytkowników.",
  version: "1.0",
  lastUpdated: "2023-09-17",
  history: "1.0 | 2023-09-17 | Treść przeniesiona bez zmian",
};

describe("legalFrontMatterSchema", () => {
  describe("given complete fields with one history line", () => {
    it("parses the history line into a version, a date and a note", () => {
      expect(legalFrontMatterSchema.parse(FIELDS)).toEqual({
        title: "Regulamin serwisu",
        description: FIELDS.description,
        version: "1.0",
        lastUpdated: "2023-09-17",
        history: [
          {
            version: "1.0",
            date: "2023-09-17",
            note: "Treść przeniesiona bez zmian",
          },
        ],
      });
    });
  });

  describe("given several history lines and an effective date", () => {
    it("keeps the lines in order and the date", () => {
      const result = legalFrontMatterSchema.parse({
        ...FIELDS,
        version: "1.1",
        effectiveFrom: "2026-12-05",
        history: [
          "1.0 | 2023-09-17 | Pierwsza",
          "1.1 | 2026-12-05 | Druga | z kreską",
        ],
      });

      expect(result.effectiveFrom).toBe("2026-12-05");
      expect(result.history.map((entry) => entry.note)).toEqual([
        "Pierwsza",
        "Druga | z kreską",
      ]);
    });
  });

  describe("given a field that is missing or empty", () => {
    it.each([
      ["title", { ...FIELDS, title: " " }],
      ["description", { ...FIELDS, description: undefined }],
      ["version", { ...FIELDS, version: undefined }],
      ["lastUpdated", { ...FIELDS, lastUpdated: undefined }],
      ["history", { ...FIELDS, history: [] }],
    ])("rejects a document without %s", (_, fields) => {
      expect(legalFrontMatterSchema.safeParse(fields).success).toBe(false);
    });
  });

  describe("given a date that is not a day of the calendar", () => {
    it.each([
      "17.09.2023",
      "2023-02-30",
      "2023-13-01",
    ])("rejects %s", (date) => {
      expect(
        legalFrontMatterSchema.safeParse({ ...FIELDS, lastUpdated: date })
          .success,
      ).toBe(false);
    });
  });

  describe("given a description too short or too long for a search result", () => {
    it.each([
      "Za krótki opis.",
      "x".repeat(161),
    ])("rejects %s", (description) => {
      expect(
        legalFrontMatterSchema.safeParse({ ...FIELDS, description }).success,
      ).toBe(false);
    });
  });

  describe("given a history line with a part missing", () => {
    it("rejects it", () => {
      expect(
        legalFrontMatterSchema.safeParse({
          ...FIELDS,
          history: "1.0 | 2023-09-17",
        }).success,
      ).toBe(false);
    });
  });

  describe("given a history that does not list the version in force", () => {
    it("rejects it", () => {
      expect(
        legalFrontMatterSchema.safeParse({ ...FIELDS, version: "2.0" }).success,
      ).toBe(false);
    });
  });
});
