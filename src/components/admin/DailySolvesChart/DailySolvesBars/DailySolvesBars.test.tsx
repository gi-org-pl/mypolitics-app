import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DailySolvesBars } from "./DailySolvesBars";

const renderBars = (counts: number[], pointed?: number) => {
  const onPoint = vi.fn();
  const { container } = renderWithI18n(
    <DailySolvesBars
      counts={counts}
      pointed={pointed}
      toDay={(index) => `dzień ${index + 1}`}
      onPoint={onPoint}
    />,
  );

  return {
    onPoint,
    bars: [...container.querySelectorAll<HTMLElement>("[data-count]")],
    slider: screen.getByRole("slider", { name: "Dzień" }),
  };
};

describe("<DailySolvesBars />", () => {
  afterEach(() => vi.restoreAllMocks());

  it("draws a bar for each day, as high as its part of the highest", () => {
    const { bars } = renderBars([5, 0, 20]);

    expect(bars.map(({ style }) => style.height)).toEqual([
      "25%",
      "0%",
      "100%",
    ]);
    expect(screen.getByText("Najwięcej, dzień 3:")).toBeInTheDocument();
  });

  it("draws nothing for days nobody solved a quiz on", () => {
    const { bars } = renderBars([0, 0]);

    expect(bars.map(({ style }) => style.height)).toEqual(["0px", "0px"]);
  });

  it("reads the last day to a screen reader", () => {
    expect(renderBars([5, 1]).slider).toHaveAttribute(
      "aria-valuetext",
      "dzień 2, 1 rozwiązanie",
    );
  });

  it("goes to a day with the keyboard", () => {
    const { onPoint, slider } = renderBars([5, 1, 3], 0);

    expect(slider).toHaveAttribute("aria-valuetext", "dzień 1, 5 rozwiązań");

    fireEvent.change(slider, { target: { value: "1" } });

    expect(onPoint).toHaveBeenCalledWith(1);
  });

  it("reads the day a mouse is over, a touched one until the next touch", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 0, 300, 100),
    );
    const { onPoint, slider } = renderBars([5, 1, 3]);
    const plot = slider.parentElement as HTMLElement;

    fireEvent.pointerMove(plot, { clientX: 150, pointerType: "mouse" });
    expect(onPoint).toHaveBeenLastCalledWith(1);

    fireEvent.pointerLeave(plot, { pointerType: "touch" });
    expect(onPoint).toHaveBeenCalledTimes(1);

    fireEvent.pointerLeave(plot, { pointerType: "mouse" });
    expect(onPoint).toHaveBeenLastCalledWith(undefined);
  });
});
