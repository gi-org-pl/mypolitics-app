import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthProviderButtons } from "./AuthProviderButtons";

describe("AuthProviderButtons", () => {
  describe("given no provider waited for", () => {
    it("hands the pressed one over", () => {
      const onSelect = vi.fn();
      renderWithI18n(<AuthProviderButtons onSelect={onSelect} />);

      fireEvent.click(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      );

      expect(onSelect).toHaveBeenCalledWith("google");
    });
  });

  describe("given Google is waited for", () => {
    it("says so on its busy button", () => {
      renderWithI18n(
        <AuthProviderButtons waitingFor="google" onSelect={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Czekamy na Google…" }),
      ).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("given another sign-in on its way", () => {
    it("disables the buttons", () => {
      renderWithI18n(<AuthProviderButtons isDisabled onSelect={vi.fn()} />);

      expect(
        screen.getByRole("button", { name: "Kontynuuj z Google" }),
      ).toBeDisabled();
    });
  });
});
