import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ShortResultsAxis } from "@/types/short-results";
import { toShortResultsAxis } from "@/utils/short-results/toShortResultsAxis";
import { createAxisPair } from "@/utils/vitest/createAxisPair";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SINGLE_COLUMN_AXES_MAX } from "../ShortResultsCard.constants";
import { ShortResultsAxes } from "./ShortResultsAxes";

const createAxes = (count: number): ShortResultsAxis[] =>
  Array.from({ length: count }, (_, index) =>
    toShortResultsAxis(
      createAxisPair(`axis-${index}`, "Lewica", "Prawica", 60, 40),
      { marker: 50, axisScale: "proportional" },
      `Oś ${index}`,
    ),
  );

const getAxes = () => screen.getAllByTestId("short-results-axis");

describe("<ShortResultsAxes />", () => {
  describe("given as many axes as fit in one column", () => {
    it("draws a row for each: the mark of the lead, the names and the bar", () => {
      renderWithI18n(
        <ShortResultsAxes
          axes={createAxes(SINGLE_COLUMN_AXES_MAX)}
          zoom={1}
          isAlone={false}
        />,
      );

      const [first] = getAxes();

      expect(getAxes()).toHaveLength(SINGLE_COLUMN_AXES_MAX);
      expect(first).toHaveTextContent("Oś 0— Lewica");
      expect(first).toHaveTextContent("60%");
      expect(first).toHaveTextContent("40%");
      expect(screen.getByTestId("short-results-axes")).not.toHaveClass(
        "grid-cols-2",
      );
    });

    it("marks nobody on an axis whose sides are equal", () => {
      const [axis] = createAxes(1);

      renderWithI18n(
        <ShortResultsAxes
          axes={[{ ...axis, lead: null }]}
          zoom={1}
          isAlone={false}
        />,
      );

      expect(getAxes()[0]).toHaveTextContent("Oś 0— Remis");
    });
  });

  describe("given more", () => {
    it("draws them in two columns", () => {
      renderWithI18n(
        <ShortResultsAxes
          axes={createAxes(SINGLE_COLUMN_AXES_MAX + 1)}
          zoom={1}
          isAlone={false}
        />,
      );

      expect(getAxes()).toHaveLength(SINGLE_COLUMN_AXES_MAX + 1);
      expect(getAxes()[0]).toHaveTextContent("Oś 0— Lewica");
      expect(screen.getByTestId("short-results-axes")).toHaveClass(
        "grid-cols-2",
      );
    });
  });
});
