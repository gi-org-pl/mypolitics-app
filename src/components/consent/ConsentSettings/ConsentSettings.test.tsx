import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createConsentValue } from "@/utils/vitest/consent/createConsentValue";
import { renderWithConsent } from "@/utils/vitest/consent/renderWithConsent";

import { ConsentSettings } from "./ConsentSettings";

describe("<ConsentSettings />", () => {
  describe("given the settings are open", () => {
    it("shows them in a dialog with its title", () => {
      renderWithConsent(
        <ConsentSettings />,
        createConsentValue({ isSettingsOpen: true }),
      );

      const dialog = screen.getByRole("dialog");

      expect(
        within(dialog).getByText("Ustawienia plików cookies"),
      ).toBeInTheDocument();
      expect(
        within(dialog).getByRole("checkbox", { name: "Analityczne" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the settings are closed", () => {
    it("shows no dialog", () => {
      renderWithConsent(<ConsentSettings />, createConsentValue());

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
