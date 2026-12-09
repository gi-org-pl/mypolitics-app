import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { QuizExample } from "@/types/quiz-example";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizExampleChips } from "./QuizExampleChips";

const example = (seed: number, name?: string, imageUrl?: string) =>
  ({
    seed,
    leader:
      name === undefined
        ? undefined
        : createOrientation(`o${seed}`, name, { imageUrl, color: "#945BA4" }),
    result: { scores: {}, answers: [] },
    resolved: { modules: [] },
  }) as QuizExample;

const EXAMPLES = [
  example(0, "Centrowy demokrata", "/a.svg"),
  example(4, "Zielony postępowiec"),
  example(7),
];

describe("<QuizExampleChips />", () => {
  describe("given examples", () => {
    it("names each by what leads it, or by its number, in a labelled group", () => {
      renderWithI18n(
        <QuizExampleChips
          examples={EXAMPLES}
          activeIndex={0}
          onSelect={vi.fn()}
        />,
      );

      expect(
        screen.getByRole("group", { name: "Przykładowe wyniki" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByRole("button").map((chip) => chip.textContent),
      ).toEqual(["Centrowy demokrata", "Zielony postępowiec", "Przykład 3"]);
    });

    it("marks the active one as pressed", () => {
      renderWithI18n(
        <QuizExampleChips
          examples={EXAMPLES}
          activeIndex={1}
          onSelect={vi.fn()}
        />,
      );

      expect(
        screen
          .getAllByRole("button")
          .map((chip) => chip.getAttribute("aria-pressed")),
      ).toEqual(["false", "true", "false"]);
    });

    it("draws every symbol at one size, the avatar or the disc", () => {
      renderWithI18n(
        <QuizExampleChips
          examples={EXAMPLES}
          activeIndex={0}
          onSelect={vi.fn()}
        />,
      );

      const [withImage, withoutImage] =
        screen.getAllByTestId("orientation-avatar");

      expect(withImage).toHaveClass("size-14", "md:size-10");
      expect(withoutImage).toHaveClass("size-14", "md:size-10");
    });
  });

  describe("when a chip is pressed", () => {
    it("selects that example", () => {
      const onSelect = vi.fn();

      renderWithI18n(
        <QuizExampleChips
          examples={EXAMPLES}
          activeIndex={0}
          onSelect={onSelect}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Przykład 3" }));

      expect(onSelect).toHaveBeenCalledWith(2);
    });
  });
});
