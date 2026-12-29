import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SignUpPanel } from "./SignUpPanel";
import type { SignUpPanelProps } from "./SignUpPanel.types";

const renderPanel = (props: Partial<SignUpPanelProps> = {}) => {
  const handlers = {
    onProviderSelect: vi.fn(),
    onSubmit: vi.fn(),
    onCaptchaUnavailable: vi.fn(),
    onCaptchaReady: vi.fn(),
  };
  renderWithI18n(
    <MemoryRouter>
      <SignUpPanel
        heading="Załóż konto"
        description="Stwórz własny quiz na myPolitics!"
        view={{ isSubmitting: false, captchaResetKey: 0 }}
        termsHref="/terms"
        privacyHref="/privacy"
        signInHref="/sign-in"
        headingLevel={1}
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("SignUpPanel", () => {
  beforeEach(() => {
    mockResizeObserver();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the card", () => {
    it("shows the heading, Google, the form and the way to the sign-in", () => {
      renderPanel();

      expect(
        screen.getByRole("heading", { level: 1, name: "Załóż konto" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeEnabled();
      expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
      expect(screen.getByText("Masz już konto?")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toHaveAttribute(
        "href",
        "/sign-in",
      );
      expect(screen.queryByRole("alert")).toBeNull();
    });

    it("hands Google over", () => {
      const { onProviderSelect } = renderPanel();

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(onProviderSelect).toHaveBeenCalledWith("google");
    });
  });

  describe("given an error", () => {
    it("says it above the card", () => {
      renderPanel({
        view: {
          isSubmitting: false,
          captchaResetKey: 0,
          error: { kind: "terms-outdated" },
        },
      });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Regulamin się zmienił",
      );
    });
  });

  describe("given the registration on its way", () => {
    it("disables Google", () => {
      renderPanel({ view: { isSubmitting: true, captchaResetKey: 0 } });

      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeDisabled();
    });
  });
});
