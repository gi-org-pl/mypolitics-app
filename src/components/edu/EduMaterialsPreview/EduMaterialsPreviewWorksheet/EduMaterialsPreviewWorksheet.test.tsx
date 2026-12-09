import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduMaterialsPreviewWorksheet } from "./EduMaterialsPreviewWorksheet";

describe("<EduMaterialsPreviewWorksheet />", () => {
  describe("when rendered", () => {
    it("shows the first task and the five tasks of the worksheet", () => {
      renderWithI18n(<EduMaterialsPreviewWorksheet />);

      expect(
        screen.getByText(
          "Wymień siedem państw, z którymi Polska graniczy lądowo.",
        ),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(5);
    });
  });
});
