import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugRanking } from "./SurveyDebugRanking";

describe("<SurveyDebugRanking />", () => {
  describe("given orientations", () => {
    it("lists each with its value and points, in the order given", () => {
      renderWithI18n(
        <SurveyDebugRanking
          ranking={[
            {
              orientation: createOrientation("right", "Prawica"),
              points: 3,
              maximum: 4,
              value: 75,
            },
            {
              orientation: createOrientation("centre"),
              points: 0,
              maximum: 0,
            },
          ]}
        />,
      );

      const rows = screen.getAllByRole("listitem");

      expect(rows).toHaveLength(2);
      expect(rows[0]).toHaveTextContent("Prawica75.0% (3/4 pkt)");
      expect(rows[1]).toHaveTextContent("centre- (0/0 pkt)");
    });

    it("scrolls inside the panel when the list is long", () => {
      renderWithI18n(
        <SurveyDebugRanking
          ranking={[
            {
              orientation: createOrientation("left", "Lewica"),
              points: 0,
              maximum: 0,
            },
          ]}
        />,
      );

      expect(
        screen.getByRole("list", { name: "Ranking orientacji" }),
      ).toHaveClass("max-h-60", "overflow-y-auto");
    });
  });

  describe("given no orientations", () => {
    it("renders nothing", () => {
      const { container } = renderWithI18n(<SurveyDebugRanking ranking={[]} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
