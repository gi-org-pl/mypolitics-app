import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFinderPrompt } from "./QuizFinderPrompt";

const ICONS = [{ kind: "set", id: "fa-scroll", color: "#F89D37" }] as const;

describe("<QuizFinderPrompt />", () => {
  describe("given the first question", () => {
    it("shows its place and its bubble, with the way back that cannot be pressed", () => {
      renderWithI18n(
        <QuizFinderPrompt
          position={1}
          count={3}
          text="Co Cię interesuje?"
          icons={ICONS}
          onBack={vi.fn()}
        />,
      );

      expect(screen.getByText("pytanie 1 z 3")).toBeInTheDocument();
      expect(screen.getByText("Co Cię interesuje?")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Poprzednie pytanie" }),
      ).toBeDisabled();
    });

    it("never cuts its place short for the pictures beside it", () => {
      renderWithI18n(
        <QuizFinderPrompt
          position={1}
          count={3}
          text="Co Cię interesuje?"
          icons={ICONS}
          onBack={vi.fn()}
        />,
      );

      expect(screen.getByText("pytanie 1 z 3")).toHaveClass("shrink-0");
    });
  });

  describe("given a later question", () => {
    it("goes back when the way back is pressed", () => {
      const onBack = vi.fn();

      renderWithI18n(
        <QuizFinderPrompt
          position={2}
          count={3}
          text="Co ma pokazać wynik?"
          icons={ICONS}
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
