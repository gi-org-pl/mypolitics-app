import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SettingsField } from "./SettingsField";

describe("<SettingsField />", () => {
  describe("given a label and a control", () => {
    it("names the control by the label", () => {
      render(
        <SettingsField label="Znacznik" htmlFor="box">
          <input id="box" />
        </SettingsField>,
      );

      expect(screen.getByLabelText("Znacznik")).toBe(
        document.getElementById("box"),
      );
    });

    it("puts the label id where a control is named by aria-labelledby", () => {
      render(
        <SettingsField label="Osie" labelId="osie">
          <div />
        </SettingsField>,
      );

      expect(screen.getByText("Osie").id).toBe("osie");
    });
  });

  describe("given a hint", () => {
    it("shows it under the control", () => {
      render(
        <SettingsField label="Pole" hint="Podpowiedź">
          <input />
        </SettingsField>,
      );

      expect(screen.getByText("Podpowiedź")).toBeTruthy();
    });
  });

  describe("given an error and a hint", () => {
    it("says the error as an alert instead of the hint", () => {
      render(
        <SettingsField label="Pole" hint="Podpowiedź" error="Błąd">
          <input />
        </SettingsField>,
      );

      expect(screen.getByRole("alert").textContent).toBe("Błąd");
      expect(screen.queryByText("Podpowiedź")).toBeNull();
    });
  });

  describe("given neither an error nor a hint", () => {
    it("shows no line under the control", () => {
      render(
        <SettingsField label="Pole">
          <input />
        </SettingsField>,
      );

      expect(screen.queryByRole("alert")).toBeNull();
    });
  });
});
