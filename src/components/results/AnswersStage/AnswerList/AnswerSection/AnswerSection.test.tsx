import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerSection } from "./AnswerSection";

describe("<AnswerSection />", () => {
  describe("given a group of answers", () => {
    it("lists them under what they did and how many they are", () => {
      renderWithI18n(
        <AnswerSection
          group={{
            id: "full",
            title: "Z kompletem punktów",
            items: [
              { id: "a", thesis: "Pierwsza.", answer: "Za" },
              { id: "b", thesis: "Druga.", answer: "Przeciw" },
            ],
          }}
        />,
      );

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Z kompletem punktów 2 odpowiedzi",
        }),
      ).toBeVisible();
      expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });
  });
});
