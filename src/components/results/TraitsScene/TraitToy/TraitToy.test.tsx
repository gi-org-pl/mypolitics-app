import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { TraitToy } from "./TraitToy";

const drawToy = (shares: number[]) =>
  renderWithI18n(
    <TraitToy
      orientation={createOrientation("bike", "Rower")}
      shares={shares}
      label="Rower"
      partsRef={null}
    />,
  );

describe("<TraitToy />", () => {
  describe("given all the points", () => {
    it("closes the ring and shows the pill of the trait", () => {
      drawToy([1, 1, 1]);

      expect(screen.getByTestId("ring-burst")).toBeInTheDocument();
      expect(screen.getByTestId("trait-label")).toHaveAttribute(
        "data-earned",
        "true",
      );
    });
  });

  describe("given a point too few", () => {
    it("does neither", () => {
      drawToy([1, 0.5, 1]);

      expect(screen.queryByTestId("ring-burst")).not.toBeInTheDocument();
      expect(screen.getByTestId("trait-label")).toHaveAttribute(
        "data-earned",
        "false",
      );
    });
  });
});
