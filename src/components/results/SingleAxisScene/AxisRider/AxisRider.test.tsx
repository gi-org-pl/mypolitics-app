import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { AxisRider } from "./AxisRider";

describe("<AxisRider />", () => {
  describe("given the percent of a bar", () => {
    it("stands over the end of its fill, never beside the bar", () => {
      render(
        <AxisRider
          ref={null}
          orientation={createOrientation("green", "Zieleń")}
          value={72}
        />,
      );

      const rider = screen.getByTestId("axis-rider");

      expect(rider.style.getPropertyValue("--axis-position")).toBe("72%");
      expect(rider.className).toContain("left-[clamp(");
      expect(screen.getByTestId("orientation-avatar")).toBeInTheDocument();
    });
  });
});
