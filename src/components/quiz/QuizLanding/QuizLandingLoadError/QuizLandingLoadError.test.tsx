import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizLandingLoadError } from "./QuizLandingLoadError";

describe("<QuizLandingLoadError />", () => {
  describe("when the quiz could not be read", () => {
    it("announces the failure with its heading and line", () => {
      renderWithI18n(<QuizLandingLoadError onRetry={vi.fn()} />);

      const alert = within(screen.getByRole("alert"));

      expect(
        alert.getByRole("heading", { name: "Nie udało się wczytać quizu" }),
      ).toBeInTheDocument();
      expect(
        alert.getByText("Sprawdź połączenie z internetem i spróbuj ponownie."),
      ).toBeInTheDocument();
    });
  });

  describe("when the retry button is pressed", () => {
    it("asks for the quiz again", () => {
      const onRetry = vi.fn();

      renderWithI18n(<QuizLandingLoadError onRetry={onRetry} />);
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
