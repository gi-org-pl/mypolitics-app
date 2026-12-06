import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDebugAxes } from "./SurveyDebugAxes";

describe("<SurveyDebugAxes />", () => {
  describe("given axes", () => {
    it("lists each as one line", () => {
      renderWithI18n(
        <SurveyDebugAxes
          axes={[
            {
              id: "axis",
              kind: "single",
              answered: 1,
              entry: { orientation: createOrientation("left", "Lewica") },
            },
          ]}
        />,
      );

      expect(screen.getByRole("list", { name: "Osie" }).textContent).toBe(
        "Lewica -",
      );
    });
  });

  describe("given no axes", () => {
    it("renders nothing", () => {
      const { container } = renderWithI18n(<SurveyDebugAxes axes={[]} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
