import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MATCH_BAND_COLORS } from "@/constants/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MatchBar } from "./MatchBar";

describe("<MatchBar />", () => {
  describe("given the percent of a match", () => {
    it("draws it in the colour of its band, with the start of both bands", () => {
      renderWithI18n(<MatchBar name="Lew" value={64} />);

      expect(screen.getByRole("img", { name: "Lew: 64%" })).toBeInTheDocument();
      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        "--axis-color": MATCH_BAND_COLORS.partial,
      });
      expect(screen.getByText("Częściowe")).toBeInTheDocument();
      expect(screen.getByText("Pełne")).toBeInTheDocument();
    });
  });
});
