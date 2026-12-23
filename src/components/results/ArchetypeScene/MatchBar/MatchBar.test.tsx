import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MATCH_BAND_COLORS } from "@/constants/results";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MatchBar } from "./MatchBar";

const orientation = {
  ...createOrientation("lew", "Lew"),
  color: "#2f9e44",
  imageUrl: "https://example.com/lion.png",
};

const draw = (value: number, isNamed: boolean) =>
  renderWithI18n(
    <MatchBar
      orientation={orientation}
      name="Lew"
      value={value}
      isNamed={isNamed}
    />,
  );

const getFill = () => screen.getByTestId("universal-axis-fill-start");

describe("<MatchBar />", () => {
  describe("given a named match", () => {
    it("draws the bar of the card, with the start of both bands", () => {
      const { container } = draw(64, true);

      expect(screen.getByRole("img", { name: "Lew: 64%" })).toBeInTheDocument();
      expect(getFill()).toHaveStyle({ "--axis-color": orientation.color });
      expect(
        container.querySelector(`img[src="${orientation.imageUrl}"]`),
      ).toBeInTheDocument();
      expect(screen.getByText("Częściowe")).toBeInTheDocument();
      expect(screen.getByText("Pełne")).toBeInTheDocument();
    });
  });

  describe("given nobody named", () => {
    it("draws the percent without the picture and the colour", () => {
      const { container } = draw(41, false);

      expect(getFill()).toHaveStyle({
        "--axis-color": MATCH_BAND_COLORS.none,
      });
      expect(
        container.querySelector(`img[src="${orientation.imageUrl}"]`),
      ).not.toBeInTheDocument();
    });
  });
});
