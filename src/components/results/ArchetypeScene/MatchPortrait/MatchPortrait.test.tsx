import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { MatchPortrait } from "./MatchPortrait";

const draw = (value: number, isNamed: boolean) =>
  render(
    <MatchPortrait
      ref={null}
      orientation={createOrientation("lew", "Lew")}
      value={value}
      isNamed={isNamed}
    />,
  );

const getLayer = (testId: string) =>
  screen.getByTestId(testId).closest("[data-shown]");

describe("<MatchPortrait />", () => {
  describe("given nobody is named", () => {
    it("shows the question mark alone", () => {
      draw(40, false);

      expect(getLayer("results-header-question-mark")).toHaveAttribute(
        "data-shown",
        "true",
      );
      expect(getLayer("results-header-ring")).toHaveAttribute(
        "data-shown",
        "false",
      );
    });
  });

  describe("given a partial match", () => {
    it("shows the character in its ring", () => {
      draw(64, true);

      expect(getLayer("results-header-ring")).toHaveAttribute(
        "data-shown",
        "true",
      );
      expect(screen.getByTestId("results-header-ring-arc")).toHaveAttribute(
        "stroke-dasharray",
        "64 100",
      );
      expect(screen.queryByTestId("match-burst")).toBeNull();
    });
  });

  describe("given a match", () => {
    it("celebrates it", () => {
      draw(80, true);

      expect(screen.getByTestId("match-burst")).toBeInTheDocument();
    });
  });
});
