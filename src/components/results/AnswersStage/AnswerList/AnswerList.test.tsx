import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerList } from "./AnswerList";

describe("<AnswerList />", () => {
  describe("given groups of answers", () => {
    it("is a named region the keyboard can scroll, with a heading for each", () => {
      renderWithI18n(
        <AnswerList
          groups={[
            {
              id: "short",
              title: "Bez kompletu",
              items: [{ id: "a", thesis: "Pierwsza.", answer: "Za" }],
            },
            {
              id: "full",
              title: "Z kompletem",
              items: [{ id: "b", thesis: "Druga.", answer: "Za" }],
            },
          ]}
        />,
      );

      expect(
        screen.getByRole("region", { name: "Odpowiedzi" }),
      ).toHaveAttribute("tabindex", "0");
      expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
    });
  });
});
