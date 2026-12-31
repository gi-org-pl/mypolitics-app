import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { PercentScene } from "./PercentScene";

describe("<PercentScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("given the sample answers", () => {
    it("shows the percent of every side", () => {
      renderWithI18n(
        <PercentScene result={createHolidayExample().result} isOwn={false} />,
      );

      expect(
        screen.getAllByRole("listitem").map(({ textContent }) => textContent),
      ).toEqual(["Góry67%", "Morze17%", "Spokój25%", "Przygoda50%"]);
    });
  });

  describe("when the points are chosen", () => {
    it("shows the points the percents come from", () => {
      renderWithI18n(
        <PercentScene result={createHolidayExample().result} isOwn={false} />,
      );
      fireEvent.click(screen.getByRole("radio", { name: "Punkty" }));

      expect(
        screen.getAllByRole("listitem").map(({ textContent }) => textContent),
      ).toEqual(["Góry4 z 6", "Morze1 z 6", "Spokój1 z 4", "Przygoda2 z 4"]);
    });
  });
});
