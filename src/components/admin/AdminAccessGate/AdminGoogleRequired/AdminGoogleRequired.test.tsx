import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminGoogleRequired } from "./AdminGoogleRequired";

describe("<AdminGoogleRequired />", () => {
  it("asks for a Google sign-in", () => {
    renderWithI18n(<AdminGoogleRequired onContinue={vi.fn()} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Zaloguj się przez Google",
      }),
    ).toBeInTheDocument();
  });

  describe("when the Google button is pressed", () => {
    it("continues with Google", () => {
      const onContinue = vi.fn();
      renderWithI18n(<AdminGoogleRequired onContinue={onContinue} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(onContinue).toHaveBeenCalledTimes(1);
    });
  });

  describe("while the page is on its way to Google", () => {
    it("does not continue a second time", () => {
      const onContinue = vi.fn();
      renderWithI18n(<AdminGoogleRequired isWaiting onContinue={onContinue} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(onContinue).not.toHaveBeenCalled();
    });
  });
});
