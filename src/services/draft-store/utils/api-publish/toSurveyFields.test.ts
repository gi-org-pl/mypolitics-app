import { describe, expect, it } from "vitest";
import { toEditableFields } from "@/services/draft-store/utils/api-remote/toEditableFields";
import type { QuizDraft } from "@/types/quiz-draft";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toSurveyFields } from "./toSurveyFields";

const LOGO_ID = "00000000-0000-4000-8000-000000000201";
const BANNER_ID = "00000000-0000-4000-8000-000000000202";

const asset = (id: string, uri: string): QuizDraft["assets"][number] => ({
  id,
  mime: "image/png",
  width: 10,
  height: 10,
  uri,
});

describe("toSurveyFields()", () => {
  describe("given a quiz in two languages with a description and a time", () => {
    const draft: QuizDraft = {
      ...createTestDraft(),
      languages: { default: "pl", supported: ["pl", "uk"] },
      config: [{ key: "averageFinishTime", value: 7 }],
      copies: [
        { key: "title", lang: "pl", value: "Tytuł" },
        { key: "title", lang: "uk", value: "Назва" },
        { key: "description", lang: "pl", value: "Opis" },
      ],
    };

    it("sends every text in every language, filled from the default one", () => {
      expect(
        toSurveyFields(draft, { default: "pl", supported: ["pl", "ua"] }),
      ).toEqual({
        title: { pl: "Tytuł", ua: "Назва" },
        description: { pl: "Opis", ua: "Opis" },
        type: "COMMUNITY",
        isPublic: false,
        averageFinishTime: 7,
        supportedLanguages: ["pl", "ua"],
        defaultLanguage: "pl",
      });
    });
  });

  describe("given a quiz without a description", () => {
    it("sends the title as its description", () => {
      const fields = toSurveyFields(createTestDraft(), {
        default: "pl",
        supported: ["pl"],
      });

      expect(fields.description).toEqual({ pl: "Jakie miasto chcesz?" });
    });
  });

  describe("given images uploaded to an address", () => {
    it("sends the logo and the banner", () => {
      const draft: QuizDraft = {
        ...createTestDraft(),
        config: [
          { key: "image.logo", value: LOGO_ID },
          { key: "image.banner", value: BANNER_ID },
        ],
        assets: [
          asset(LOGO_ID, "https://cdn.example.com/logo.png"),
          asset(BANNER_ID, "https://cdn.example.com/banner.png"),
        ],
      };

      expect(
        toSurveyFields(draft, { default: "pl", supported: ["pl"] }),
      ).toMatchObject({
        logoUrl: "https://cdn.example.com/logo.png",
        imageUrl: "https://cdn.example.com/banner.png",
      });
    });
  });

  describe("given an image an admin gave as an address in the editor", () => {
    it("sends it to the API as the logo, and as a change of the copy", () => {
      const draft = setQuizImage(createTestDraft(), "image.logo", {
        id: LOGO_ID,
        uri: "https://cdn.example.com/logo.svg",
        mime: "image/*",
        width: 512,
        height: 512,
      });
      const fields = toSurveyFields(draft, {
        default: "pl",
        supported: ["pl"],
      });

      expect(fields.logoUrl).toBe("https://cdn.example.com/logo.svg");
      expect(toEditableFields(fields)).toMatchObject({
        logoUrl: "https://cdn.example.com/logo.svg",
        imageUrl: null,
      });
    });
  });

  describe("given images still in the browser's store, or missing", () => {
    it("sends neither", () => {
      const draft: QuizDraft = {
        ...createTestDraft(),
        config: [
          { key: "image.logo", value: LOGO_ID },
          { key: "image.banner", value: BANNER_ID },
        ],
        assets: [asset(LOGO_ID, "local:logo")],
      };
      const fields = toSurveyFields(draft, {
        default: "pl",
        supported: ["pl"],
      });

      expect(fields).not.toHaveProperty("logoUrl");
      expect(fields).not.toHaveProperty("imageUrl");
    });
  });
});
