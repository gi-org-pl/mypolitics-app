import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MultiAxisIllustration } from "./MultiAxisIllustration";

const allowMotion = () =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: false })),
  );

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

    it("shows the main axis, then opens the group with its narrower axes, and stays open", () => {
      renderWithI18n(<MultiAxisIllustration />);

      expect(getAxes()).toHaveLength(1);
      advance(1600);
      expect(getAxes()).toHaveLength(3);
      advance(10_000);
      expect(getAxes()).toHaveLength(3);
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
