import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisDeleteDescription } from "./AxisDeleteDescription";

describe("<AxisDeleteDescription />", () => {
  describe("given an axis no module shows", () => {
    it("says only that the orientations stay", () => {
      renderWithI18n(<AxisDeleteDescription usedBy={[]} />);

      expect(screen.getByText("Orientacje z końców osi zostaną.")).toBeTruthy();
    });
  });

  describe("given one module", () => {
    it("names it", () => {
      renderWithI18n(<AxisDeleteDescription usedBy={["Kompas"]} />);

      expect(
        screen.getByText(
          "Jest użyta w module Kompas. Zniknie z niego. Orientacje z końców osi zostaną.",
        ),
      ).toBeTruthy();
    });
  });

  describe("given several modules", () => {
    it("lists them", () => {
      renderWithI18n(
        <AxisDeleteDescription usedBy={["Kompas", "Zestaw osi"]} />,
      );

      expect(
        screen.getByText(
          "Jest użyta w modułach Kompas i Zestaw osi. Zniknie z nich. Orientacje z końców osi zostaną.",
        ),
      ).toBeTruthy();
    });
  });
});
