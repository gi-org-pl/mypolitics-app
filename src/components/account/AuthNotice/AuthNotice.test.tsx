import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AuthNotice } from "./AuthNotice";

describe("AuthNotice", () => {
  describe("given a title and a text", () => {
    it("announces both in a red box", () => {
      renderWithI18n(
        <AuthNotice title="Za dużo prób" text="Spróbuj później." />,
      );

      const alert = screen.getByRole("alert");
      expect(alert).toHaveTextContent("Za dużo prób");
      expect(alert).toHaveTextContent("Spróbuj później.");
      expect(alert.className).toContain("border-gi-red");
    });
  });

  describe("given the done tone", () => {
    it("draws the box green", () => {
      renderWithI18n(<AuthNotice title="Wysłaliśmy" tone="done" />);

      expect(screen.getByRole("alert").className).toContain("border-gi-green");
    });
  });

  describe("given an action", () => {
    it("calls it on a press", () => {
      const onPress = vi.fn();
      renderWithI18n(
        <AuthNotice title="Tytuł" action={{ label: "Wyślij", onPress }} />,
      );

      fireEvent.click(screen.getByRole("button", { name: "Wyślij" }));

      expect(onPress).toHaveBeenCalledOnce();
    });

    it("disables it while it is busy", () => {
      renderWithI18n(
        <AuthNotice
          title="Tytuł"
          action={{ label: "Wyślij", isBusy: true, onPress: vi.fn() }}
        />,
      );

      expect(screen.getByRole("button", { name: "Wyślij" })).toBeDisabled();
    });
  });
});
