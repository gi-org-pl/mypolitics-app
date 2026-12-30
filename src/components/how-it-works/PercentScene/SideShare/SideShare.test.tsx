import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SideShare } from "./SideShare";

const { adventure } = createHolidayExample().result;

const renderShare = (isPercent: boolean) => {
  renderWithI18n(
    <ul>
      <SideShare entry={adventure} longest={6} isPercent={isPercent} />
    </ul>,
  );

  return screen.getByTestId("side-share-bar");
};

describe("<SideShare />", () => {
  describe("given points", () => {
    it("is as long as the points the side can get, beside the longest one", () => {
      const bar = renderShare(false);

      expect(screen.getByText("2 z 4")).toBeInTheDocument();
      expect(bar.children).toHaveLength(4);
      expect(Number.parseFloat(bar.style.width)).toBeCloseTo((4 / 6) * 100);
    });
  });

  describe("given a percent", () => {
    it("takes the full width with the same places", () => {
      const bar = renderShare(true);

      expect(screen.getByText("50%")).toBeInTheDocument();
      expect(bar.children).toHaveLength(4);
      expect(bar).toHaveStyle({ width: "100%" });
    });
  });
});
