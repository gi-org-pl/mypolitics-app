import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HorizontalBarIllustration } from "./HorizontalBarIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const getWidths = () =>
  screen
    .getAllByTestId("horizontal-bar-illustration-row")
    .map(
      (row) =>
        (
          row.querySelector(
            '[data-testid="universal-axis-fill-start"]',
          ) as HTMLElement | null
        )?.style.width ?? "none",
    );

describe("<HorizontalBarIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("starts with empty bars, then fills them, the closest first and longest", () => {
      renderWithI18n(<HorizontalBarIllustration />);

      expect(getWidths()).toEqual(["0%", "0%", "0%"]);
      advance(1600);
      expect(getWidths()).toEqual(["85%", "60%", "35%"]);
    });
  });

  describe("given reduced motion", () => {
    it("shows the filled ranking", () => {
      renderWithI18n(<HorizontalBarIllustration />);

      expect(getWidths()).toEqual(["85%", "60%", "35%"]);
    });
  });

  describe("given any step", () => {
    it("is an ordered list named by what it shows, its rows hidden from assistive technology", () => {
      renderWithI18n(<HorizontalBarIllustration />);

      const list = screen.getByRole("list", {
        name: "Ranking: paski od najbliższej do najdalszej orientacji.",
      });

      expect(list.tagName).toBe("OL");
      for (const row of screen.getAllByTestId(
        "horizontal-bar-illustration-row",
      )) {
        expect(row).toHaveAttribute("aria-hidden", "true");
      }
    });
  });
});
