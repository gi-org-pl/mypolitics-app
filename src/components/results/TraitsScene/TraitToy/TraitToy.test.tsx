import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { TraitToy } from "./TraitToy";

const drawToy = (points: number[]) =>
  renderWithI18n(
    <TraitToy
      orientation={createOrientation("bike", "Rower")}
      points={points}
      asked={0}
      partsRef={null}
    />,
  );

describe("<TraitToy />", () => {
  describe("given all the points", () => {
    it("closes the ring and shows the pill of the trait", () => {
      drawToy([2, 2, 2]);

      expect(screen.getByTestId("ring-burst")).toBeInTheDocument();
      expect(screen.getByTestId("trait-label")).toHaveAttribute(
        "data-earned",
        "true",
      );
    });
  });

  describe("given a point too few", () => {
    it("does neither", () => {
      drawToy([2, 1, 2]);

      expect(screen.queryByTestId("ring-burst")).not.toBeInTheDocument();
      expect(screen.getByTestId("trait-label")).toHaveAttribute(
        "data-earned",
        "false",
      );
    });
  });
});
