import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RESULT_MODULE_TYPES } from "@/constants/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingModules } from "./EditorLandingModules";

describe("<EditorLandingModules />", () => {
  describe("when it is rendered", () => {
    it("lists a tile of every result module type with what it shows, none of them added", () => {
      renderWithI18n(<EditorLandingModules />);

      expect(screen.getAllByRole("listitem")).toHaveLength(
        RESULT_MODULE_TYPES.length,
      );
      expect(screen.getByText("Ranking")).toBeInTheDocument();
      expect(
        screen.getByText("Orientacje od najlepiej dopasowanej"),
      ).toBeInTheDocument();
      expect(screen.queryByText("Dodany")).not.toBeInTheDocument();
    });
  });
});
