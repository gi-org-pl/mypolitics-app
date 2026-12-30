import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduMaterialsPreview } from "./EduMaterialsPreview";

describe("<EduMaterialsPreview />", () => {
  describe("when rendered", () => {
    it("is a section named by its heading, with three materials", () => {
      renderWithI18n(<EduMaterialsPreview />);

      const section = screen.getByRole("region", {
        name: "Co dostajesz do lekcji",
      });
      const [materials] = within(section).getAllByRole("list");

      expect(materials.children).toHaveLength(3);
    });

    it("shows the first pages of the scenario and the worksheet and the poster", () => {
      renderWithI18n(<EduMaterialsPreview />);

      for (const name of [
        "Pierwsza strona scenariusza 1: Polska i jej sąsiedzi",
        "Pierwsza strona karty pracy do scenariusza 1",
        "Plakat „Poznaj siebie i innych”",
      ]) {
        expect(screen.getByRole("img", { name })).toBeInTheDocument();
      }
    });

    it("leaves no placeholder behind", () => {
      renderWithI18n(<EduMaterialsPreview />);

      expect(screen.queryByText("Szkic treści")).not.toBeInTheDocument();
      expect(screen.queryByText(/przygotowaniu/)).not.toBeInTheDocument();
    });
  });
});
