import { describe, expect, it } from "vitest";

import type { AnswerDraft } from "@/types/quiz-draft";

import { readAnswerText } from "./readAnswerText";

const answer = (
  config: AnswerDraft["config"],
  copies: AnswerDraft["copies"],
): AnswerDraft => ({ id: "a", position: 0, effects: [], config, copies });

const stepped = (copies: AnswerDraft["copies"] = []) =>
  answer([{ key: "step", value: "agree_strongly" }], copies);

describe("readAnswerText()", () => {
  describe("given a stepped answer with its own label", () => {
    it("gives its own label in every language that has one", () => {
      const labelled = stepped([
        { key: "text", lang: "pl", value: "Zdecydowanie się zgadzam" },
        { key: "text", lang: "en", value: "Totally" },
      ]);

      expect(readAnswerText(labelled, "pl", "pl")).toBe(
        "Zdecydowanie się zgadzam",
      );
      expect(readAnswerText(labelled, "en", "pl")).toBe("Totally");
    });
  });

  describe("given a stepped answer with no text in the language asked for", () => {
    it("gives its step's wording there before the default text", () => {
      expect(
        readAnswerText(
          stepped([{ key: "text", lang: "pl", value: "Mocno tak" }]),
          "en",
          "pl",
        ),
      ).toBe("Strongly agree");
    });

    it("gives the default language's text where there are no wordings", () => {
      expect(
        readAnswerText(
          stepped([{ key: "text", lang: "pl", value: "Mocno tak" }]),
          "uk",
          "pl",
        ),
      ).toBe("Mocno tak");
    });

    it("gives the default language's wording when it has no text at all", () => {
      expect(readAnswerText(stepped(), "uk", "pl")).toBe("Zdecydowanie za");
    });

    it("gives an empty text when neither language has wordings or text", () => {
      expect(readAnswerText(stepped(), "uk", "ru")).toBe("");
    });
  });

  describe("given a stepped answer with only spaces in the language asked for", () => {
    it("gives its step's wording there", () => {
      expect(
        readAnswerText(
          stepped([
            { key: "text", lang: "pl", value: "Mocno tak" },
            { key: "text", lang: "en", value: " " },
          ]),
          "en",
          "pl",
        ),
      ).toBe("Strongly agree");
    });
  });

  describe("given a custom answer", () => {
    describe("when it has only spaces in the language asked for", () => {
      it("gives the default language's text", () => {
        expect(
          readAnswerText(
            answer(
              [],
              [
                { key: "text", lang: "pl", value: "To zależy" },
                { key: "text", lang: "en", value: " " },
              ],
            ),
            "en",
            "pl",
          ),
        ).toBe("To zależy");
      });
    });

    describe("when it has no text in the language asked for", () => {
      it("gives the default language's text", () => {
        expect(
          readAnswerText(
            answer([], [{ key: "text", lang: "pl", value: "To zależy" }]),
            "en",
            "pl",
          ),
        ).toBe("To zależy");
      });
    });

    describe("when it has no text at all", () => {
      it("gives an empty text", () => {
        expect(readAnswerText(answer([], []), "en", "pl")).toBe("");
      });
    });
  });
});
