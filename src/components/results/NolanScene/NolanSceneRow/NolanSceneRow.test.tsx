import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SCENE_COMPASS } from "@/utils/module-scene/sceneModules.fixtures";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ROW_STEP } from "../NolanScene.constants";
import { NolanSceneRow } from "./NolanSceneRow";

const { horizontal } = toNolanChartProps(SCENE_COMPASS);

const renderRow = (axis = horizontal) => {
  const onStep = vi.fn();

  renderWithI18n(
    <NolanSceneRow
      axis={axis}
      direction="horizontal"
      coordinate={-0.55}
      lean="start"
      color="#ff6464"
      onStep={onStep}
    />,
  );

  return { onStep };
};

describe("<NolanSceneRow />", () => {
  describe("given an axis that leans to one side", () => {
    it("names the axis with the name of that side, and draws both percents", () => {
      renderRow();

      expect(screen.getByRole("heading")).toHaveTextContent(
        "Ulice — raczej pieszo",
      );
      expect(screen.getByText("76%")).toBeInTheDocument();
      expect(screen.getByText("21%")).toBeInTheDocument();
    });
  });

  describe("given a side without a name", () => {
    it("calls it by a neutral word on its arrow", () => {
      const { start } = horizontal;
      const orientation = { ...start.entry.orientation, name: " " };

      renderRow({
        ...horizontal,
        start: { ...start, entry: { ...start.entry, orientation } },
      });

      expect(
        screen.getByRole("button", { name: "Przesuń w stronę: Wynik" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the arrow at an end is pressed", () => {
    it.each([
      ["Przesuń w stronę: Ruch pieszy", -ROW_STEP],
      ["Przesuń w stronę: Ruch samochodowy", ROW_STEP],
    ])("pushes the point that way: %s", (name, step) => {
      const { onStep } = renderRow();
      const arrow = screen.getByRole("button", { name });

      fireEvent.click(arrow);

      expect(onStep).toHaveBeenCalledExactlyOnceWith(step);
      expect(arrow).not.toHaveAttribute("aria-haspopup");
    });
  });
});
