import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionMenuSheetHead } from "./QuestionMenuSheetHead";

describe("<QuestionMenuSheetHead />", () => {
  describe("given a title", () => {
    it("shows it for the eye only, next to a close button", () => {
      renderWithI18n(
        <QuestionMenuSheetHead title="Pytanie 2" onClose={vi.fn()} />,
      );

      expect(screen.getByText("Pytanie 2")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByRole("button", { name: "Zamknij" })).toBeVisible();
    });
  });

  describe("when the close button is pressed", () => {
    it("closes the sheet", () => {
      const onClose = vi.fn();
      renderWithI18n(
        <QuestionMenuSheetHead title="Pytanie 2" onClose={onClose} />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
