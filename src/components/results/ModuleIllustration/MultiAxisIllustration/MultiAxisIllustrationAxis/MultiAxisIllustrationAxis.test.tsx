import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MULTI_AXIS_GROUP } from "../MultiAxisIllustration.constants";
import { MultiAxisIllustrationAxis } from "./MultiAxisIllustrationAxis";

const [MAIN] = MULTI_AXIS_GROUP;

describe("<MultiAxisIllustrationAxis />", () => {
  describe("given the main axis", () => {
    it("splits the bar between its two poles, without numbers, at full width", () => {
      renderWithI18n(<MultiAxisIllustrationAxis axis={MAIN} />);

      expect(screen.getByTestId("universal-axis-fill-start")).toHaveStyle({
        width: "65%",
      });
      expect(screen.getByTestId("universal-axis-fill-end")).toHaveStyle({
        width: "35%",
      });
      expect(
        screen.getByTestId("multi-axis-illustration-axis"),
      ).not.toHaveTextContent(/\d/);
      expect(
        screen.getByTestId("multi-axis-illustration-axis"),
      ).not.toHaveClass("pl-4");
    });
  });

  describe("given a narrower axis", () => {
    it("stands a little in from the edge", () => {
      renderWithI18n(<MultiAxisIllustrationAxis axis={MAIN} isNarrow />);

      expect(screen.getByTestId("multi-axis-illustration-axis")).toHaveClass(
        "pl-4",
      );
    });
  });
});
