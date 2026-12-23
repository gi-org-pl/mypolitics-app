import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SingleAxisToy } from "./SingleAxisToy";

const orientation = createOrientation("green", "Zieleń");

describe("<SingleAxisToy />", () => {
  describe("given a value at the reference line", () => {
    it("draws the title in its colour, the line and the rider", () => {
      renderWithI18n(
        <SingleAxisToy
          entry={{ orientation, value: 60 }}
          marker={60}
          riderRef={null}
        />,
      );

      expect(screen.getByTestId("orientation-chip")).toHaveAttribute(
        "data-look",
        "emphasised",
      );
      expect(screen.getByTestId("universal-axis-marker")).toBeInTheDocument();
      expect(
        screen
          .getByTestId("axis-rider")
          .style.getPropertyValue("--axis-position"),
      ).toBe("60%");
    });
  });

  describe("given a value below it", () => {
    it("draws the title without its colour", () => {
      renderWithI18n(
        <SingleAxisToy
          entry={{ orientation, value: 59 }}
          marker={60}
          riderRef={null}
        />,
      );

      expect(screen.getByTestId("orientation-chip")).toHaveAttribute(
        "data-look",
        "neutral",
      );
    });
  });

  describe("given an orientation with nothing to title it by and no value", () => {
    it("draws the bar alone, from its start", () => {
      renderWithI18n(
        <SingleAxisToy
          entry={{
            orientation: { ...orientation, name: "", imageUrl: undefined },
          }}
          marker={false}
          riderRef={null}
        />,
      );

      expect(screen.queryByTestId("orientation-chip")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("universal-axis-marker"),
      ).not.toBeInTheDocument();
      expect(
        screen
          .getByTestId("axis-rider")
          .style.getPropertyValue("--axis-position"),
      ).toBe("0%");
    });
  });
});
