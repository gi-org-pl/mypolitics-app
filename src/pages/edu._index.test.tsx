import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduPage from "./edu._index";

describe("<EduPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(<EduPage />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Quizy Edukacyjne" }),
      ).toBeInTheDocument();
    });
  });
});
