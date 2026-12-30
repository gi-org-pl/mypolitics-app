import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HOLIDAY_AXES } from "@/constants/how-it-works";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { WeightScene } from "./WeightScene";

const { quiz } = createHolidayExample();

const getPoints = () =>
  screen.getAllByText(/^\d+ punkt/).map(({ textContent }) => textContent);

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("<WeightScene />", () => {
  // The scene shows its last picture at once.
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("given the first topic picked as important", () => {
    it("shows 3 points instead of 2 for an answer in it", () => {
      renderWithI18n(<WeightScene quiz={quiz} />);

      expect(getPoints()).toEqual(["3 punkty", "2 punkty"]);
      expect(screen.getAllByText("×1,5")).toHaveLength(1);
    });
  });

  describe("when the reader changes the important topics", () => {
    it("multiplies the points of the picked ones", () => {
      renderWithI18n(<WeightScene quiz={quiz} />);

      press("Tempo");
      expect(getPoints()).toEqual(["3 punkty", "3 punkty"]);

      press("Miejsce");
      expect(getPoints()).toEqual(["2 punkty", "3 punkty"]);

      press("Tempo");
      expect(getPoints()).toEqual(["2 punkty", "2 punkty"]);
      expect(screen.queryByText("×1,5")).not.toBeInTheDocument();
    });
  });

  it("says the weight every topic of the example quiz has", () => {
    renderWithI18n(<WeightScene quiz={quiz} />);

    expect(
      screen.getByText(/w tym przykładzie przez 1,5\./),
    ).toBeInTheDocument();
    expect(HOLIDAY_AXES.map(({ weight }) => weight)).toEqual([1.5, 1.5]);
  });
});
