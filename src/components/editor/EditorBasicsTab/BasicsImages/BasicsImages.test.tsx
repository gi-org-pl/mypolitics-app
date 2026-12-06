import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { BasicsImages } from "./BasicsImages";

vi.mock("./BasicsImageField/BasicsImageField", () => ({
  BasicsImageField: ({ field }: { field: { key: string } }) => (
    <span>{field.key}</span>
  ),
}));

describe("<BasicsImages />", () => {
  describe("given the quiz", () => {
    it("shows the banner field, then the logo field, under Obrazy", () => {
      renderWithI18n(<BasicsImages />);

      expect(screen.getByRole("heading", { name: "Obrazy" })).toBeVisible();
      expect(
        screen.getAllByText(/^image\./).map((each) => each.textContent),
      ).toEqual(["image.banner", "image.logo"]);
    });
  });
});
