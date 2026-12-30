import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getAxisShares } from "@/utils/axis/getAxisShares";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { AxisScene } from "./AxisScene";

const { result } = createHolidayExample();

const getValues = () =>
  screen.getAllByText(/^\d+%$/).map(({ textContent }) => textContent);

describe("<AxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("given the sample answers", () => {
    it("shows the shares the axis of a real result has", () => {
      const place = getAxisShares(result.mountains.value, result.sea.value);
      const pace = getAxisShares(result.calm.value, result.adventure.value);

      renderWithI18n(<AxisScene result={result} isOwn={false} />);

      expect(getValues()).toEqual(["80%", "20%", "33%", "67%"]);
      expect(getValues()).toEqual(
        [place?.start, place?.end, pace?.start, pace?.end].map(
          (share) => `${share?.displayValue}%`,
        ),
      );
    });
  });

  describe("when the sides are taken apart", () => {
    // The axis of a real result leaves out a percent its part has no room for.
    it("shows the percents of the last scene", () => {
      renderWithI18n(<AxisScene result={result} isOwn={false} />);
      fireEvent.click(screen.getByRole("radio", { name: "Osobno" }));

      expect(getValues()).toEqual(["67%", "25%", "50%"]);
    });
  });
});
