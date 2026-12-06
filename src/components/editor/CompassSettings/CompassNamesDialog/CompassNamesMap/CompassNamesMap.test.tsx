import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassNamesMap } from "./CompassNamesMap";

const COLORS = {
  topLeft: "#112233",
  topRight: "#223344",
  bottomLeft: "#334455",
  bottomRight: "#445566",
};

describe("<CompassNamesMap />", () => {
  describe("given the colours and an active corner", () => {
    it("draws four corners and outlines only the active one", () => {
      renderWithI18n(
        <CompassNamesMap colors={COLORS} activeCorner="topRight" />,
      );

      const active = screen.getByTestId("compass-names-corner-topRight");

      expect(active).toHaveAttribute("data-active", "true");
      expect(active).toHaveClass("ring-2");
      for (const key of ["topLeft", "bottomLeft", "bottomRight"]) {
        const corner = screen.getByTestId(`compass-names-corner-${key}`);

        expect(corner).toHaveAttribute("data-active", "false");
        expect(corner).not.toHaveClass("ring-2");
      }
    });

    it("paints each corner with its colour", () => {
      renderWithI18n(<CompassNamesMap colors={COLORS} />);

      expect(
        screen
          .getByTestId("compass-names-corner-bottomLeft")
          .style.getPropertyValue("--nolan-color"),
      ).toBe("#334455");
    });
  });

  describe("given no active corner", () => {
    it("outlines none and hides itself from assistive technology", () => {
      const { container } = renderWithI18n(<CompassNamesMap colors={COLORS} />);

      expect(container.querySelector(".ring-2")).toBeNull();
      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
