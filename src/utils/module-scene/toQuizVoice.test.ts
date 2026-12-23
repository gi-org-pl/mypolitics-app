import { describe, expect, it } from "vitest";

import { toQuizVoice } from "./toQuizVoice";

const LOGO = "https://example.com/logo.svg";
const ANNA = { id: "a", name: "Anna", imageUrl: "https://example.com/a.png" };

describe("toQuizVoice", () => {
  describe("given one author", () => {
    it("speaks as that author", () => {
      expect(toQuizVoice({ authors: [ANNA], logoUrl: LOGO })).toEqual({
        name: "Anna",
        imageUrl: "https://example.com/a.png",
      });
    });

    it("takes the logo of the quiz where the author has no picture", () => {
      expect(
        toQuizVoice({
          authors: [{ ...ANNA, imageUrl: undefined }],
          logoUrl: LOGO,
        }),
      ).toEqual({ name: "Anna", imageUrl: LOGO });
    });
  });

  describe("given several authors, or none", () => {
    it.each([
      ["several", [ANNA, { id: "b", name: "Jan" }]],
      ["none", undefined],
    ])("speaks for the quiz, with its logo and no name: %s", (_, authors) => {
      expect(toQuizVoice({ authors, logoUrl: LOGO })).toEqual({
        imageUrl: LOGO,
      });
    });
  });
});
