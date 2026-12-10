import { describe, expect, it } from "vitest";

import type { OwnResultModule } from "@/types/results";

import { toSingleLanguageModule } from "./toSingleLanguageModule";

const record: OwnResultModule = {
  id: "compass",
  type: "nolan_chart",
  position: 3,
  column: "end",
  axisIds: ["economy", "society"],
  config: [
    { key: "marker", value: "none" },
    { key: "color.topLeft", value: "#ff0000" },
  ],
  copies: [
    { key: "title", value: { pl: "Kompas", en: "Compass" } },
    { key: "description", value: { pl: "Dwie osie.", en: "Two axes." } },
    { key: "label.centre", value: { pl: "Centrowy", en: "Centrist" } },
    {
      key: "label.horizontalStartModerate",
      value: { pl: "Lewicowy gospodarczo" },
    },
    { key: "note", value: { pl: "Uwaga", en: "Note" } },
  ],
};

const getCopy = (language: string, key: string) =>
  toSingleLanguageModule(record, language).copies.find(
    (pair) => pair.key === key,
  )?.value;

describe("toSingleLanguageModule()", () => {
  describe("given a record with its texts in two languages", () => {
    it.each([
      ["en", "Compass", "Two axes.", "Centrist"],
      ["pl", "Kompas", "Dwie osie.", "Centrowy"],
    ])(
      "holds each text in the language asked for: %s",
      (language, title, description, centre) => {
        expect(getCopy(language, "title")).toBe(title);
        expect(getCopy(language, "description")).toBe(description);
        expect(getCopy(language, "label.centre")).toBe(centre);
      },
    );

    it("turns every text into the one of that language, a key the app does not know included", () => {
      expect(getCopy("en", "note")).toBe("Note");
      expect(getCopy("pl", "note")).toBe("Uwaga");
    });

    it("falls back to Polish for a text that is not written in that language", () => {
      expect(getCopy("en", "label.horizontalStartModerate")).toBe(
        "Lewicowy gospodarczo",
      );
      expect(getCopy("de", "title")).toBe("Kompas");
      expect(getCopy("de", "label.centre")).toBe("Centrowy");
    });

    it("leaves the settings, the order of the pairs and every other field as written", () => {
      expect(toSingleLanguageModule(record, "en")).toStrictEqual({
        id: "compass",
        type: "nolan_chart",
        position: 3,
        column: "end",
        axisIds: ["economy", "society"],
        config: [
          { key: "marker", value: "none" },
          { key: "color.topLeft", value: "#ff0000" },
        ],
        copies: [
          { key: "title", value: "Compass" },
          { key: "description", value: "Two axes." },
          { key: "label.centre", value: "Centrist" },
          {
            key: "label.horizontalStartModerate",
            value: "Lewicowy gospodarczo",
          },
          { key: "note", value: "Note" },
        ],
      });
    });

    it("leaves the record it was given as it is", () => {
      const before = structuredClone(record);

      toSingleLanguageModule(record, "en");

      expect(record).toStrictEqual(before);
    });
  });

  describe("given a record without texts", () => {
    it("has an empty list of texts, and no settings where it had none", () => {
      expect(
        toSingleLanguageModule(
          {
            id: "header",
            type: "header",
            position: 0,
            orientationIds: ["a"],
          },
          "pl",
        ),
      ).toStrictEqual({
        id: "header",
        type: "header",
        position: 0,
        orientationIds: ["a"],
        copies: [],
      });
    });
  });
});
