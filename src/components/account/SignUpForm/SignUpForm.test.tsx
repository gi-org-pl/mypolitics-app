import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { loadTurnstile } from "@/utils/account/loadTurnstile";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SignUpForm } from "./SignUpForm";
import type { SignUpFormProps } from "./SignUpForm.types";

vi.mock("@/utils/account/loadTurnstile", () => ({ loadTurnstile: vi.fn() }));

const renderForm = (props: Partial<SignUpFormProps> = {}) => {
  const handlers = {
    onSubmit: vi.fn(),
    onCaptchaUnavailable: vi.fn(),
    onCaptchaReady: vi.fn(),
  };
  renderWithI18n(
    <SignUpForm
      isSubmitting={false}
      captchaResetKey={0}
      termsHref="/terms"
      privacyHref="/privacy"
      {...handlers}
      {...props}
    />,
  );

  return handlers;
};

const submitButton = () => screen.getByRole("button", { name: "Załóż konto" });

describe("SignUpForm", () => {
  // Athena's Checkbox measures its hidden input with a ResizeObserver,
  // which jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
    vi.mocked(loadTurnstile).mockReturnValue(new Promise(() => undefined));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the form without a captcha key", () => {
    it("has the fields, the declarations and an enabled button", () => {
      renderForm();

      expect(
        screen.getByLabelText("Jak mamy się do Ciebie zwracać?"),
      ).toHaveAttribute("placeholder", "Imię");
      expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
      expect(screen.getByLabelText("Hasło")).toHaveAttribute(
        "autocomplete",
        "new-password",
      );
      expect(
        screen.getByRole("checkbox", { name: /16 lat/ }),
      ).toBeInTheDocument();
      expect(submitButton()).toBeEnabled();
      expect(loadTurnstile).not.toHaveBeenCalled();
    });
  });

  describe("when it is sent empty", () => {
    it("says what is missing under each field and focuses the first", () => {
      const { onSubmit } = renderForm();

      fireEvent.click(submitButton());

      const name = screen.getByLabelText("Jak mamy się do Ciebie zwracać?");
      expect(name).toHaveAccessibleDescription("Wpisz imię.");
      expect(name).toHaveFocus();
      expect(screen.getByLabelText("Hasło")).toHaveAccessibleDescription(
        "Wpisz hasło.",
      );
      expect(
        screen.getByText(
          "Konto mogą założyć osoby, które mają ukończone 16 lat.",
        ),
      ).toBeInTheDocument();
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  describe("when it is sent with a short password", () => {
    it("names the API's minimum", () => {
      renderForm();

      fireEvent.change(screen.getByLabelText("Hasło"), {
        target: { value: "krótkie" },
      });
      fireEvent.click(submitButton());

      expect(screen.getByLabelText("Hasło")).toHaveAccessibleDescription(
        "Hasło musi mieć co najmniej 12 znaków.",
      );
    });
  });

  describe("when it is sent filled in", () => {
    it("hands the values out", () => {
      const { onSubmit } = renderForm();

      fireEvent.change(
        screen.getByLabelText("Jak mamy się do Ciebie zwracać?"),
        { target: { value: "Ala" } },
      );
      fireEvent.change(screen.getByLabelText("E-mail"), {
        target: { value: "ala.nowak@example.com" },
      });
      fireEvent.change(screen.getByLabelText("Hasło"), {
        target: { value: "a-long-password" },
      });
      fireEvent.click(screen.getByRole("checkbox", { name: /16 lat/ }));
      fireEvent.click(screen.getByRole("checkbox", { name: /Akceptuję/ }));
      fireEvent.click(submitButton());

      expect(onSubmit).toHaveBeenCalledWith({
        name: "Ala",
        email: "ala.nowak@example.com",
        password: "a-long-password",
      });
    });
  });

  describe("given a captcha key", () => {
    it("loads the widget and waits for its check", () => {
      renderForm({ captchaSiteKey: "site-key" });

      expect(loadTurnstile).toHaveBeenCalled();
      expect(submitButton()).toBeDisabled();
    });
  });
});
