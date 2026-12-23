import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ResolvedCategoryArrow } from "@/types/results";
import { RESULT_ARROWS } from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { CategoryStop } from "./CategoryStop";

describe("<CategoryStop />", () => {
  describe("given a category of several questions", () => {
    it("gives its number, its name and which questions moved the taker how", () => {
      renderWithI18n(
        <CategoryStop arrow={RESULT_ARROWS[0]} isOn onToggle={vi.fn()} />,
      );

      const stop = screen.getByTestId("contributions-stop");

      expect(stop).toHaveTextContent("1");
      expect(stop).toHaveTextContent("Światopogląd");
      expect(
        screen.getByText(
          "Pytania 1-43 przesunęły Cię lekko w prawo i wyraźnie w dół.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a category of one question", () => {
    it("speaks of one question", () => {
      const single: ResolvedCategoryArrow = {
        ...RESULT_ARROWS[0],
        firstQuestionNumber: 5,
        lastQuestionNumber: 5,
        vertical: null,
      };

      renderWithI18n(<CategoryStop arrow={single} isOn onToggle={vi.fn()} />);

      expect(
        screen.getByText("Pytanie 5 przesunęło Cię lekko w prawo."),
      ).toBeInTheDocument();
    });
  });

  describe("given an arrow whose moves along each axis are too small to name", () => {
    it("names its larger move as slight", () => {
      const small: ResolvedCategoryArrow = {
        ...RESULT_ARROWS[0],
        from: { x: 0, y: 0 },
        to: { x: 0.012, y: -0.018 },
        horizontal: null,
        vertical: null,
      };

      renderWithI18n(<CategoryStop arrow={small} isOn onToggle={vi.fn()} />);

      expect(
        screen.getByText("Pytania 1-43 przesunęły Cię lekko w dół."),
      ).toBeInTheDocument();
    });
  });

  it("is a switch named by the category", () => {
    const onToggle = vi.fn();

    renderWithI18n(
      <CategoryStop arrow={RESULT_ARROWS[0]} isOn onToggle={onToggle} />,
    );

    const control = screen.getByRole("switch", { name: "Światopogląd" });

    expect(control).toBeChecked();

    fireEvent.click(control);

    expect(onToggle).toHaveBeenCalledOnce();
  });

  describe("given a category that is left out", () => {
    it("is off", () => {
      renderWithI18n(
        <CategoryStop
          arrow={RESULT_ARROWS[0]}
          isOn={false}
          onToggle={vi.fn()}
        />,
      );

      expect(screen.getByRole("switch")).not.toBeChecked();
    });
  });
});
