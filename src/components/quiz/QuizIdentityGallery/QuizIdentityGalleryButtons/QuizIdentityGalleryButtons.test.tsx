import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizIdentityGalleryButtons } from "./QuizIdentityGalleryButtons";

describe("<QuizIdentityGalleryButtons />", () => {
  describe("given a row that overflows, at its start", () => {
    it("offers next only, and steps forward on a press", () => {
      const onForward = vi.fn();

      renderWithI18n(
        <QuizIdentityGalleryButtons
          canGoBack={false}
          canGoForward
          onBack={vi.fn()}
          onForward={onForward}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Poprzednie tożsamości" }),
      ).toHaveAttribute("aria-disabled", "true");
      fireEvent.click(
        screen.getByRole("button", { name: "Następne tożsamości" }),
      );

      expect(onForward).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a row at its end", () => {
    it("steps back on a press", () => {
      const onBack = vi.fn();

      renderWithI18n(
        <QuizIdentityGalleryButtons
          canGoBack
          canGoForward={false}
          onBack={onBack}
          onForward={vi.fn()}
        />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Poprzednie tożsamości" }),
      );

      expect(onBack).toHaveBeenCalledTimes(1);
      expect(
        screen.getByRole("button", { name: "Następne tożsamości" }),
      ).toHaveAttribute("aria-disabled", "true");
    });

    it("keeps the focus on the button with nowhere to go, and a press does nothing", () => {
      const onForward = vi.fn();

      renderWithI18n(
        <QuizIdentityGalleryButtons
          canGoBack
          canGoForward={false}
          onBack={vi.fn()}
          onForward={onForward}
        />,
      );

      const next = screen.getByRole("button", { name: "Następne tożsamości" });

      next.focus();
      fireEvent.click(next);

      expect(next).toHaveFocus();
      expect(next).toBeEnabled();
      expect(onForward).not.toHaveBeenCalled();
    });
  });

  describe("given a row that does not overflow", () => {
    it("shows no buttons", () => {
      const { container } = renderWithI18n(
        <QuizIdentityGalleryButtons
          canGoBack={false}
          canGoForward={false}
          onBack={vi.fn()}
          onForward={vi.fn()}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
