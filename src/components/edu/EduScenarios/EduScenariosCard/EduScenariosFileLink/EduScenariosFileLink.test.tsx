import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduScenariosFileLink } from "./EduScenariosFileLink";

describe("<EduScenariosFileLink />", () => {
  describe("given a file", () => {
    it("downloads it, named by what it is and its format", () => {
      renderWithI18n(
        <EduScenariosFileLink url="https://x/karta.pdf" label="Karta pracy" />,
      );

      const link = screen.getByRole("link", { name: "Karta pracy PDF" });

      expect(link).toHaveAttribute("href", "https://x/karta.pdf");
      expect(link).toHaveAttribute("download");
    });
  });
});
