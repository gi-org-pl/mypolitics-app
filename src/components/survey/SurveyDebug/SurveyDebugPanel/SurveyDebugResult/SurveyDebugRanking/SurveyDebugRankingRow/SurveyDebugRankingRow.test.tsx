import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugRankingRow } from "./SurveyDebugRankingRow";

const renderRow = (
  entry: Parameters<typeof SurveyDebugRankingRow>[0]["entry"],
) =>
  renderWithI18n(
    <ol>
      <SurveyDebugRankingRow entry={entry} />
    </ol>,
  );

describe("<SurveyDebugRankingRow />", () => {
  describe("given an orientation with a value", () => {
    it("shows its name, its value and its points", () => {
      renderRow({
        orientation: createOrientation("right", "Prawica"),
        points: 3,
        maximum: 4,
        value: 75,
      });

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "Prawica75.0% (3/4 pkt)",
      );
    });
  });

  describe("given a nameless orientation with no value", () => {
    it("shows its identifier and a dash", () => {
      renderRow({
        orientation: createOrientation("centre"),
        points: 0,
        maximum: 0,
      });

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "centre- (0/0 pkt)",
      );
    });
  });
});
