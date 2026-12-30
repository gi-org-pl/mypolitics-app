import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EduMaterialsPreviewPage } from "./EduMaterialsPreviewPage";

describe("<EduMaterialsPreviewPage />", () => {
  describe("given the picture of a page", () => {
    it("shows it with its description", () => {
      render(<EduMaterialsPreviewPage src="/page.png" alt="Pierwsza strona" />);

      expect(
        screen.getByRole("img", { name: "Pierwsza strona" }),
      ).toHaveAttribute("src", "/page.png");
    });
  });
});
