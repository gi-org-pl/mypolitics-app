import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduUses } from "./EduUses";

describe("<EduUses />", () => {
  describe("when rendered", () => {
    it("lists the six uses under its heading", () => {
      renderWithI18n(<EduUses />);

      const section = screen.getByRole("region", { name: "Zastosowania" });

      expect(
        within(section).getAllByRole("heading", { level: 3 }),
      ).toHaveLength(6);
      expect(
        within(section).getByRole("heading", { name: "Na lekcji WOS" }),
      ).toBeInTheDocument();
    });
  });
});
