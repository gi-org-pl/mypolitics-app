import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduMaterialsPreviewScenario } from "./EduMaterialsPreviewScenario";

describe("<EduMaterialsPreviewScenario />", () => {
  describe("when rendered", () => {
    it("lists the head of the scenario", () => {
      renderWithI18n(<EduMaterialsPreviewScenario />);

      expect(screen.getByText("Dla kogo")).toBeInTheDocument();
      expect(
        screen.getByText("Klasa VIII szkoły podstawowej"),
      ).toBeInTheDocument();
      expect(screen.getByText("45 min")).toBeInTheDocument();
    });
  });
});
