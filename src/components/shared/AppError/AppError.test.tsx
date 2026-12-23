import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AppError } from "./AppError";

describe("<AppError />", () => {
  describe("when the app could not be shown", () => {
    it("announces it with a heading, in the main landmark", () => {
      renderWithI18n(<AppError onRetry={vi.fn()} />);

      const alert = within(screen.getByRole("main")).getByRole("alert");

      expect(
        within(alert).getByRole("heading", {
          level: 1,
          name: "Coś poszło nie tak",
        }),
      ).toBeInTheDocument();
    });

    it("offers the way home without a router around it", () => {
      renderWithI18n(<AppError onRetry={vi.fn()} />);

      expect(
        screen.getByRole("link", { name: "Strona główna" }),
      ).toHaveAttribute("href", PATHS.home);
    });
  });

  describe("when the retry button is pressed", () => {
    it("asks for the app again", () => {
      const onRetry = vi.fn();

      renderWithI18n(<AppError onRetry={onRetry} />);
      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
