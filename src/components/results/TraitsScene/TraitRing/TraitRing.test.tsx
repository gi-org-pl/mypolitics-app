import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { TraitRing } from "./TraitRing";

describe("<TraitRing />", () => {
  describe("given how full three questions are", () => {
    it("has a part and a place on it for each, and says what it shows", () => {
      const partsRef = createRef<HTMLDivElement>();

      render(
        <TraitRing
          orientation={createOrientation("bike", "Rower")}
          shares={[1, 0.5, 1]}
          label="Rower: komplet punktów w 2 z 3 pytań"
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
          .getAllByTestId("ring-part-arc")
          .map((arc) => arc.getAttribute("stroke-dasharray")),
      ).toEqual(["108 360", "54 360", "108 360"]);
    });
  });
});
