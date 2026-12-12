import { describe, expect, it } from "vitest";

import type { SurveyPayload } from "@/types/survey-publish";

import { withoutImages } from "./withoutImages";

const PAYLOAD: SurveyPayload = {
  fields: {
    title: { pl: "Tytuł" },
    description: { pl: "Opis" },
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: 3,
    logoUrl: "https://cdn.example.com/logo.png",
    imageUrl: "https://cdn.example.com/banner.png",
    supportedLanguages: ["pl"],
    defaultLanguage: "pl",
  },
  categories: [],
  orientations: [],
  questions: [],
  axes: [],
  sections: [],
};

describe("withoutImages()", () => {
  it("takes the logo and the banner away and keeps the rest", () => {
    const { fields } = withoutImages(PAYLOAD);

    expect(fields).not.toHaveProperty("logoUrl");
    expect(fields).not.toHaveProperty("imageUrl");
    expect(fields).toMatchObject({
      title: { pl: "Tytuł" },
      averageFinishTime: 3,
    });
  });
});
