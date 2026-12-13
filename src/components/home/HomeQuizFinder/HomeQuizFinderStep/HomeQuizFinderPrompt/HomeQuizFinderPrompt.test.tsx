import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeQuizFinderPrompt } from "./HomeQuizFinderPrompt";

describe("<HomeQuizFinderPrompt />", () => {
  describe("given the first question", () => {
    it("shows its place and its bubble, with the way back that cannot be pressed", () => {
      renderWithI18n(
        <HomeQuizFinderPrompt
          position={1}
          count={3}
          text="Co Cię ciekawi?"
          onBack={vi.fn()}
        />,
      );

      expect(screen.getByText("pytanie 1 z 3")).toBeInTheDocument();
      expect(screen.getByText("Co Cię ciekawi?")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Poprzednie pytanie" }),
      ).toBeDisabled();
    });
  });

  describe("given a later question", () => {
    it("goes back when the way back is pressed", () => {
      const onBack = vi.fn();

      renderWithI18n(
        <HomeQuizFinderPrompt
          position={2}
          count={3}
          text="Co ma pokazać wynik?"
          onBack={onBack}
        />,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Poprzednie pytanie" }),
      );

      expect(onBack).toHaveBeenCalledTimes(1);
    });
  });
});
