import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { PickerThing } from "../ThingPicker.types";
import { ThingChip } from "./ThingChip";

const drawChip = (
  thing: Partial<PickerThing> = {},
  isPicked = false,
  isHalf = false,
) => {
  const onPick = vi.fn();

  render(
    <ThingChip
      thing={{ id: "bike", name: "Rower", ...thing }}
      isPicked={isPicked}
      isHalf={isHalf}
      onPick={onPick}
    />,
  );

  return { chip: screen.getByRole("button"), onPick };
};

describe("<ThingChip />", () => {
  describe("given a thing", () => {
    it("is a button with its name that picks it", () => {
      const { chip, onPick } = drawChip();

      expect(chip).toHaveAccessibleName("Rower");
      expect(chip).toHaveAttribute("aria-pressed", "false");

      fireEvent.click(chip);
      expect(onPick).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the picked thing", () => {
    it("says so", () => {
      expect(drawChip({}, true).chip).toHaveAttribute("aria-pressed", "true");
    });
  });

  describe("given a thing the result does not have", () => {
    it("is dashed, and says it to a screen reader", () => {
      const { chip } = drawChip({ isMissing: true, label: "Rower, nie ma" });

      expect(chip).toHaveClass("border-dashed");
      expect(chip).toHaveAccessibleName("Rower, nie ma");
      expect(screen.getByText("Rower")).toBeVisible();
    });
  });

  describe("given one of two things in a row", () => {
    it("gives up its picture on the narrowest phones", () => {
      const { chip } = drawChip({}, false, true);

      expect(chip.firstElementChild).toHaveClass("max-[359px]:hidden");
    });
  });

  describe("given one of many things", () => {
    it("keeps its picture at every width", () => {
      const { chip } = drawChip();

      expect(chip.firstElementChild).not.toHaveClass("max-[359px]:hidden");
    });
  });
});
