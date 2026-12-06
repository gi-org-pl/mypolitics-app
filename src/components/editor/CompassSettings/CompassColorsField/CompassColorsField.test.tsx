import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ORIENTATION_PALETTE } from "@/constants/color";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassColorsField } from "./CompassColorsField";

const COLORS = {
  topLeft: ORIENTATION_PALETTE[0],
  topRight: ORIENTATION_PALETTE[1],
  bottomLeft: ORIENTATION_PALETTE[2],
  bottomRight: ORIENTATION_PALETTE[3],
};

describe("<CompassColorsField />", () => {
  describe("given the colours of the corners", () => {
    it("is a group of four buttons in reading order", () => {
      renderWithI18n(<CompassColorsField colors={COLORS} onChange={vi.fn()} />);

      const group = screen.getByRole("group", { name: "Kolory ćwiartek" });
      const names = screen
        .getAllByRole("button")
        .map((each) => each.getAttribute("aria-label"));

      expect(group).toBeInTheDocument();
      expect(names).toEqual([
        "Kolor ćwiartki: lewa góra",
        "Kolor ćwiartki: prawa góra",
        "Kolor ćwiartki: lewy dół",
        "Kolor ćwiartki: prawy dół",
      ]);
    });
  });

  describe("when a colour is picked for a corner", () => {
    it("reports the corner and the colour", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <CompassColorsField colors={COLORS} onChange={onChange} />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Kolor ćwiartki: lewy dół" }),
      );
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Niebieski" }));

      expect(onChange).toHaveBeenCalledWith(
        "bottomLeft",
        ORIENTATION_PALETTE[21],
      );
    });
  });

  describe("given a phone", () => {
    it("opens the palette as a sheet", () => {
      renderWithI18n(
        <CompassColorsField colors={COLORS} isPhone onChange={vi.fn()} />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Kolor ćwiartki: prawa góra" }),
      );

      expect(screen.getByTestId("color-choice-backdrop")).toBeInTheDocument();
    });
  });
});
