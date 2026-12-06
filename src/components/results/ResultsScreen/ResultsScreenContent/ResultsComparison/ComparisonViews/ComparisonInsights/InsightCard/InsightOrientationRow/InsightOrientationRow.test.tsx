import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  groupDiffer,
  pairAgree,
  people,
} from "../../ComparisonInsights.fixtures";
import { InsightOrientationRow } from "./InsightOrientationRow";

const renderRow = (
  insight = pairAgree.orientations[0],
  rowPeople = people.slice(0, 2),
) =>
  renderWithI18n(
    <ul>
      <InsightOrientationRow insight={insight} people={rowPeople} />
    </ul>,
  );

describe("<InsightOrientationRow />", () => {
  describe("given two people", () => {
    it("names the orientation and gives each value, named for assistive technology", () => {
      renderRow();

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "ProunijnośćTy: 76%Znajomy A: 80%",
      );
    });
  });

  describe("given a group", () => {
    it("gives the range, lowest to highest", () => {
      renderRow(groupDiffer.orientations[0], people);

      expect(screen.getByText("15-85%")).toBeVisible();
    });
  });
});
