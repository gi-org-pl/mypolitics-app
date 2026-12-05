import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  groupDiffer,
  pairAgree,
  people,
} from "../../ComparisonInsights.fixtures";
import { InsightQuestionRow } from "./InsightQuestionRow";

const renderRow = (insight = pairAgree.questions[0]) =>
  renderWithI18n(
    <ul>
      <InsightQuestionRow insight={insight} people={people} />
    </ul>,
  );

const getAnswers = () =>
  within(screen.getByRole("list", { name: "Odpowiedzi" })).getAllByRole(
    "listitem",
  );

describe("<InsightQuestionRow />", () => {
  describe("given an answer both chose", () => {
    it("shows the question and one chip with both icons", () => {
      renderRow();

      expect(
        screen.getByText(
          "Władza sądownicza powinna być niezależna od parlamentu.",
        ),
      ).toBeVisible();
      expect(getAnswers()).toHaveLength(1);
      expect(
        within(getAnswers()[0])
          .getAllByRole("img")
          .map((icon) => icon.getAttribute("aria-label")),
      ).toEqual(["Ty", "Znajomy A"]);
    });
  });

  describe("given a split group", () => {
    it("shows a chip for each answer, with who chose it", () => {
      renderRow(groupDiffer.questions[0]);

      expect(getAnswers().map((answer) => answer.textContent)).toEqual([
        "Zdecydowanie za",
        "Zdecydowanie przeciw",
      ]);
      expect(within(getAnswers()[0]).getAllByRole("img")).toHaveLength(2);
    });
  });
});
