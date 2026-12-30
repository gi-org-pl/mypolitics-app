import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ReplaceContentVersion } from "./ReplaceContentVersion";

const paragraphs = () =>
  screen.getAllByRole("paragraph").map((each) => each.textContent);

describe("<ReplaceContentVersion />", () => {
  describe("given a quiz", () => {
    it("shows its title and counts its questions and orientations", () => {
      renderWithI18n(
        <ReplaceContentVersion label="Teraz" draft={createTestDraft()} />,
      );

      expect(paragraphs()).toEqual([
        "Teraz",
        "Jakie miasto chcesz?",
        "1 pytanie, 2 orientacje",
      ]);
    });
  });

  describe("given a quiz whose title is only spaces", () => {
    it("says that it has none", () => {
      renderWithI18n(
        <ReplaceContentVersion
          label="Teraz"
          draft={{
            ...createTestDraft(),
            copies: [{ key: "title", lang: "pl", value: "  " }],
          }}
        />,
      );

      expect(paragraphs()[1]).toBe("Bez tytułu");
    });
  });
});
