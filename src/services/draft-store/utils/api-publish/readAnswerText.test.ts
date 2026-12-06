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
  describe("given a stepped answer in a scale question", () => {
    describe("when the language has wordings", () => {
      it("gives its step's wording instead of its own label", () => {
        const labelled = stepped([
          { key: "text", lang: "pl", value: "Zdecydowanie się zgadzam" },
          { key: "text", lang: "en", value: "Totally" },
        ]);

        expect(readAnswerText(labelled, "pl", "pl", true)).toBe(
          "Zdecydowanie za",
        );
        expect(readAnswerText(labelled, "en", "pl", true)).toBe(
          "Strongly agree",
        );
      });
    });

    describe("when the language has no wordings", () => {
      it("gives its own text there", () => {
        expect(
          readAnswerText(
            stepped([{ key: "text", lang: "uk", value: "Так" }]),
            "uk",
            "pl",
            true,
          ),
        ).toBe("Так");
      });

      it("gives the default language's wording when it has no own text", () => {
        expect(readAnswerText(stepped(), "uk", "pl", true)).toBe(
          "Zdecydowanie za",
        );
      });

      it("gives the default language's own text when neither has wordings", () => {
        expect(
          readAnswerText(
            stepped([{ key: "text", lang: "ru", value: "Да" }]),
            "uk",
            "ru",
            true,
          ),
        ).toBe("Да");
      });

      it("gives an empty text when there is nothing else", () => {
        expect(readAnswerText(stepped(), "uk", "ru", true)).toBe("");
      });
    });
  });

  describe("given an answer in a question of one of many answers", () => {
    describe("when it has its own text in the language asked for", () => {
      it("gives that text, even on a step", () => {
        expect(
          readAnswerText(
            stepped([{ key: "text", lang: "en", value: "Yes, mostly" }]),
            "en",
            "pl",
            false,
          ),
        ).toBe("Yes, mostly");
      });
    });

    describe("when a stepped answer has no text in the language asked for", () => {
      it("gives its step's wording there before the default text", () => {
        expect(
          readAnswerText(
            stepped([{ key: "text", lang: "pl", value: "Mocno tak" }]),
            "en",
            "pl",
            false,
          ),
        ).toBe("Strongly agree");
      });

      it("gives the default language's text where there are no wordings", () => {
        expect(
          readAnswerText(
            stepped([{ key: "text", lang: "pl", value: "Mocno tak" }]),
            "uk",
            "pl",
            false,
          ),
        ).toBe("Mocno tak");
      });

      it("gives the default language's wording when it has no text at all", () => {
        expect(readAnswerText(stepped(), "uk", "pl", false)).toBe(
          "Zdecydowanie za",
        );
      });
    });

    describe("when a custom answer has no text in the language asked for", () => {
      it("gives the default language's text", () => {
        expect(
          readAnswerText(
            answer([], [{ key: "text", lang: "pl", value: "To zależy" }]),
            "en",
            "pl",
            false,
          ),
        ).toBe("To zależy");
      });
    });

    describe("when a custom answer has no text at all", () => {
      it("gives an empty text", () => {
        expect(readAnswerText(answer([], []), "en", "pl", false)).toBe("");
      });
    });
  });
});
