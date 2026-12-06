import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFilterSheet } from "./QuizFilterSheet";

const renderSheet = (onClose = vi.fn()) => {
  renderWithI18n(
    <QuizFilterSheet id="filters" onClose={onClose}>
      <button type="button">Partie</button>
    </QuizFilterSheet>,
  );

  return onClose;
};

describe("<QuizFilterSheet />", () => {
  describe("when it opens", () => {
    it("is a modal dialog named Filtry that takes the focus", () => {
      renderSheet();

      const sheet = screen.getByRole("dialog", { name: "Filtry" });

      expect(sheet).toHaveAttribute("aria-modal", "true");
      expect(sheet).toHaveAttribute("id", "filters");
      expect(sheet).toHaveFocus();
      expect(document.body.style.overflow).toBe("hidden");
    });
  });

  describe("when Tab is pressed on its last control", () => {
    it("keeps the focus inside, on its first control", () => {
      renderSheet();

      const close = screen.getByRole("button", { name: "Zamknij" });
      const last = screen.getByRole("button", { name: "Partie" });

      last.focus();
      fireEvent.keyDown(last, { key: "Tab" });

      expect(close).toHaveFocus();
    });
  });

  describe("when Escape is pressed", () => {
    it("closes", () => {
      const onClose = renderSheet();

      fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the cross or the dimmed page is pressed", () => {
    it("closes", () => {
      const onClose = renderSheet();

      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      fireEvent.mouseDown(
        screen.getByRole("dialog").parentElement as HTMLElement,
      );

      expect(onClose).toHaveBeenCalledTimes(2);
    });
  });

  describe("when a press starts inside the sheet", () => {
    it("stays open", () => {
      const onClose = renderSheet();

      fireEvent.mouseDown(screen.getByRole("button", { name: "Partie" }));

      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
