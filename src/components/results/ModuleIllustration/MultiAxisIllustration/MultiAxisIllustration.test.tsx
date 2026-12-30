import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { MultiAxisIllustration } from "./MultiAxisIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const getAxes = () => screen.queryAllByTestId("multi-axis-illustration-axis");

describe("<MultiAxisIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("shows the main axis, then fades in the narrower axes that held their place, and stays open", () => {
      renderWithI18n(<MultiAxisIllustration />);

      const narrower = () =>
        getAxes()
          .slice(1)
          .map((axis) => axis.parentElement?.dataset.state);

      expect(getAxes()).toHaveLength(3);
      expect(narrower()).toEqual(["closed", "closed"]);
      advance(1600);
      expect(narrower()).toEqual(["open", "open"]);
      advance(10_000);
      expect(narrower()).toEqual(["open", "open"]);
    });
  });

  describe("given reduced motion", () => {
    it("shows the group open", () => {
      renderWithI18n(<MultiAxisIllustration />);

      expect(getAxes()).toHaveLength(3);
      expect(getAxes()[1]).toHaveClass("pl-4");
      expect(getAxes()[0]).not.toHaveClass("pl-4");
    });
  });
});
