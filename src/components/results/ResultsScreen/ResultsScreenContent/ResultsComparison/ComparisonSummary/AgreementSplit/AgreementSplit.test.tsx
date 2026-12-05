import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Agreement } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AgreementSplit } from "./AgreementSplit";

const agreements = {
  [Agreement.Agree]: 24,
  [Agreement.Disagree]: 12,
  [Agreement.Neither]: 4,
};

const getParts = () =>
  Array.from(
    screen.getByTestId("agreement-split-bar").children,
  ) as HTMLElement[];

describe("<AgreementSplit />", () => {
  describe("given the questions of two people", () => {
    it("draws a part of the bar for each, by its share", () => {
      renderWithI18n(<AgreementSplit agreements={agreements} />);

      expect(getParts().map((part) => part.style.width)).toEqual([
        "60%",
        "30%",
        "10%",
      ]);
      expect(getParts()[0]).toHaveClass("bg-emerald-600");
      expect(getParts()[1]).toHaveClass("bg-gi-red");
    });

    it("hides the bar from assistive technology, and says each count in the legend", () => {
      renderWithI18n(<AgreementSplit agreements={agreements} />);

      expect(screen.getByTestId("agreement-split-bar")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual([
        "24 takich samych odpowiedzi",
        "12 różnych",
        "4 bez odpowiedzi",
      ]);
    });
  });

  describe("given no question", () => {
    it("draws no bar, and the legend of zeros", () => {
      renderWithI18n(
        <AgreementSplit
          agreements={{
            [Agreement.Agree]: 0,
            [Agreement.Disagree]: 0,
            [Agreement.Neither]: 0,
          }}
        />,
      );

      expect(
        screen.queryByTestId("agreement-split-bar"),
      ).not.toBeInTheDocument();
      expect(screen.getAllByRole("listitem")).toHaveLength(3);
    });
  });
});
