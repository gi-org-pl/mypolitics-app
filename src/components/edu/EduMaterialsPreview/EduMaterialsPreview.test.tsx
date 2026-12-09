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

    it("marks both pages as the content draft and the poster as still to be made", () => {
      renderWithI18n(<EduMaterialsPreview />);

      expect(screen.getAllByText("Szkic treści")).toHaveLength(2);
      expect(
        screen.getByRole("figure", {
          name: "Scenariusz 1: Polska i jej sąsiedzi",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("figure", { name: "Karta pracy" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Plakat edukacyjny")).toBeInTheDocument();
    });
  });
});
