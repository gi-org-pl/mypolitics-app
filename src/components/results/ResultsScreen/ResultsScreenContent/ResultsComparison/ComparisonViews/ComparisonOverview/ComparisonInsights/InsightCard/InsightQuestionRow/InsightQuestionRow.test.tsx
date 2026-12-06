import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  choiceDiffer,
  groupDiffer,
  pairAgree,
  people,
} from "../../ComparisonInsights.fixtures";
import { InsightQuestionRow } from "./InsightQuestionRow";

const renderRow = (insight = pairAgree.questions[0], drawn = people) =>
  renderWithI18n(
    <ul>
      <InsightQuestionRow insight={insight} people={drawn} />
    </ul>,
  );

const getWords = () => screen.getByTestId("answer-words").textContent?.trim();

describe("<InsightQuestionRow />", () => {
  describe("given a question of a pair on the scale", () => {
    it("shows the question as an item of the list", () => {
      renderRow(pairAgree.questions[0], people.slice(0, 2));

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "Władza sądownicza powinna być niezależna od parlamentu.",
      );
    });

    it("draws both on the stops of the scale, and says their answers in words", () => {
      renderRow(pairAgree.questions[0], people.slice(0, 2));

      expect(screen.getByText("Częściowo przeciw")).toBeInTheDocument();
      expect(getWords()).toBe(
        "Ty: Zdecydowanie za. Znajomy A: Zdecydowanie za.",
      );
    });
  });

  describe("given a split group", () => {
    it("gives each person the answer they chose", () => {
      renderRow(groupDiffer.questions[0]);

      expect(getWords()).toBe(
        "Ty: Zdecydowanie za. Znajomy A: Zdecydowanie przeciw. Znajomy B: Zdecydowanie za.",
      );
    });
  });

  describe("given a question with no scale", () => {
    it("draws a chip per answer", () => {
      renderRow(choiceDiffer);

      expect(
        screen.getByText("Budować mieszkania komunalne"),
      ).toBeInTheDocument();
      expect(screen.getByText("Obniżyć podatki")).toBeInTheDocument();
      expect(screen.queryByText("Częściowo przeciw")).not.toBeInTheDocument();
    });
  });
});
