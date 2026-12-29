import { screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { TraitRing } from "./TraitRing";

describe("<TraitRing />", () => {
  describe("given the points of three questions", () => {
    it("says how many are full, and has a place on each part", () => {
      const partsRef = createRef<HTMLDivElement>();

      renderWithI18n(
        <TraitRing
          orientation={createOrientation("bike", "Rower")}
          points={[2, 1, 2]}
          asked={1}
          isClosed={false}
          partsRef={partsRef}
        />,
      );

      expect(
        screen.getByRole("img", {
          name: "Rower: komplet punktów w 2 z 3 pytań",
        }),
      ).toBeInTheDocument();
      expect(partsRef.current?.children).toHaveLength(3);
      expect(
        screen
          .getAllByTestId("ring-part")
          .map(({ dataset }) => dataset.asked === "true"),
      ).toEqual([false, true, false]);
    });
  });
});
