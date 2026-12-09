import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EduDevicePreview } from "./EduDevicePreview";

describe("<EduDevicePreview />", () => {
  describe("given a screen and its caption", () => {
    it("is a figure named by its caption, with a screen that cannot be used", () => {
      render(
        <EduDevicePreview label="Pytanie z wyjaśnieniem">
          <button type="button">Zgadzam się</button>
        </EduDevicePreview>,
      );

      expect(
        screen.getByRole("figure", { name: "Pytanie z wyjaśnieniem" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Zgadzam się").closest("[inert]")).not.toBeNull();
    });
  });
});
