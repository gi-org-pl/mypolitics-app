import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { TraitLabel } from "./TraitLabel";

const drawLabel = (isEarned: boolean) => {
  renderWithI18n(
    <TraitLabel
      orientation={createOrientation("bike", "Rower")}
      isEarned={isEarned}
    />,
  );

  return screen.getByTestId("trait-pill").parentElement;
};

describe("<TraitLabel />", () => {
  describe("given an earned trait", () => {
    it("shows its pill", () => {
      expect(drawLabel(true)).toHaveAttribute("aria-hidden", "false");
    });
  });

  describe("given a trait that is not earned", () => {
    it("shows the empty place of the pill, with the name in it", () => {
      expect(drawLabel(false)).toHaveClass("opacity-0");
      expect(
        screen
          .getAllByText("Rower")
          .filter((label) => !label.closest("[aria-hidden=true]")),
      ).toHaveLength(1);
    });
  });
});
