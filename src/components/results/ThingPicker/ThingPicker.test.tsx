import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ThingPicker } from "./ThingPicker";

const drawPicker = (names: string[], onPick = vi.fn()) => {
  render(
    <ThingPicker
      label="Cechy"
      things={names.map((name) => ({ id: name, name }))}
      picked={names[0]}
      onPick={onPick}
    />,
  );

  return onPick;
};

describe("<ThingPicker />", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given several things", () => {
    it("draws each to pick, and marks the picked one", () => {
      const onPick = drawPicker(["Rower", "Auto", "Rynek"]);

      expect(screen.getByRole("group", { name: "Cechy" })).toBeInTheDocument();
      expect(screen.getByRole("button", { pressed: true })).toHaveTextContent(
        "Rower",
      );

      fireEvent.click(screen.getByRole("button", { name: "Rynek" }));
      expect(onPick).toHaveBeenCalledExactlyOnceWith("Rynek");
    });
  });

  describe("given two things", () => {
    it("shares the row between them", () => {
      drawPicker(["Rower", "Auto"]);

      for (const chip of screen.getAllByRole("button"))
        expect(chip).toHaveClass("flex-1");
    });
  });

  describe("given one thing", () => {
    it("draws nothing: there is no choice", () => {
      drawPicker(["Rower"]);

      expect(screen.queryByRole("group")).not.toBeInTheDocument();
    });
  });

  describe("given more things than its rows hold", () => {
    it("fades the last row, so the rest is expected", () => {
      vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockReturnValue(170);
      drawPicker(["Rower", "Auto", "Rynek"]);

      expect(screen.getByRole("group")).toHaveClass("md:pb-7");
    });
  });

  describe("given as many things as its rows hold", () => {
    it("fades nothing, however many there are", () => {
      drawPicker(Array.from({ length: 9 }, (_, index) => `Cecha ${index}`));

      expect(screen.getByRole("group")).not.toHaveClass("md:pb-7");
    });
  });
});
