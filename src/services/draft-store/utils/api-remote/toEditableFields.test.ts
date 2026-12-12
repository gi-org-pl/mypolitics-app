import { describe, expect, it } from "vitest";

import type { ApiSurveyFields } from "@/types/survey-publish";

import { toEditableFields } from "./toEditableFields";

const FIELDS: ApiSurveyFields = {
  title: { pl: "Tytuł" },
  description: { pl: "Opis" },
  type: "COMMUNITY",
  isPublic: false,
  averageFinishTime: 5,
  logoUrl: "https://example.com/logo.png",
  imageUrl: "https://example.com/image.png",
  supportedLanguages: ["pl"],
  defaultLanguage: "pl",
};

describe("toEditableFields()", () => {
  describe("given the fields of a survey", () => {
    it("keeps what an owner may change and drops the type and visibility", () => {
      expect(toEditableFields(FIELDS)).toEqual({
        title: { pl: "Tytuł" },
        description: { pl: "Opis" },
        averageFinishTime: 5,
        logoUrl: "https://example.com/logo.png",
        imageUrl: "https://example.com/image.png",
        supportedLanguages: ["pl"],
        defaultLanguage: "pl",
      });
    });
  });

  describe("given a survey whose images are gone", () => {
    it("sends them as null", () => {
      const { logoUrl, imageUrl, ...bare } = FIELDS;

      expect(toEditableFields(bare)).toMatchObject({
        logoUrl: null,
        imageUrl: null,
      });
    });
  });

  describe("given no right to the images", () => {
    it("leaves the logo and the banner out, not even as null", () => {
      const sent = toEditableFields(FIELDS, false);

      expect(sent).not.toHaveProperty("logoUrl");
      expect(sent).not.toHaveProperty("imageUrl");
      expect(sent).toMatchObject({ title: { pl: "Tytuł" } });
    });
  });
});
