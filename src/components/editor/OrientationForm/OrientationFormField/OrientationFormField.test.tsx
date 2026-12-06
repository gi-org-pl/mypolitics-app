import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationFormField } from "./OrientationFormField";

describe("<OrientationFormField />", () => {
  describe("given a label and a control", () => {
    it("names the control with the label", () => {
      renderWithI18n(
        <OrientationFormField label="Nazwa" htmlFor="name">
          <input id="name" />
        </OrientationFormField>,
      );

      expect(screen.getByLabelText("Nazwa")).toBeInTheDocument();
      expect(screen.queryByText("opcjonalnie")).not.toBeInTheDocument();
    });
  });

  describe("given an optional field", () => {
    it("says so beside the label", () => {
      renderWithI18n(
        <OrientationFormField label="Długi opis" labelId="long" isOptional>
          <textarea aria-labelledby="long" />
        </OrientationFormField>,
      );

      expect(screen.getByText("opcjonalnie")).toBeInTheDocument();
      expect(screen.getByRole("textbox")).toHaveAccessibleName(
        "Długi opis opcjonalnie",
      );
    });
  });
});
