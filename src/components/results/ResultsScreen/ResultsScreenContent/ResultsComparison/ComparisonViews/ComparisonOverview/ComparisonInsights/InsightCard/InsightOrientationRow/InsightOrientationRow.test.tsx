import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  groupDiffer,
  others,
  pairAgree,
} from "../../ComparisonInsights.fixtures";
import { InsightOrientationRow } from "./InsightOrientationRow";

describe("<InsightOrientationRow />", () => {
  describe("given a pair", () => {
    it("draws the taker's value as a bar with the other side on it", () => {
      renderWithI18n(
        <ul>
          <InsightOrientationRow
            insight={pairAgree.orientations[0]}
            others={others.slice(0, 1)}
          />
        </ul>,
      );

      expect(screen.getByTestId("ranked-row-name")).toHaveTextContent(
        "Prounijność",
      );
      expect(
        screen.getByRole("img", {
          name: "Prounijność: 76%, porównanie z Znajomy A: 80%",
        }),
      ).toBeVisible();
    });
  });

  describe("given a group", () => {
    it("draws everyone but the taker as a marker", () => {
      renderWithI18n(
        <ul>
          <InsightOrientationRow
            insight={groupDiffer.orientations[0]}
            others={others}
          />
        </ul>,
      );

      expect(screen.getAllByTestId("universal-axis-group-marker")).toHaveLength(
        2,
      );
    });
  });
});
