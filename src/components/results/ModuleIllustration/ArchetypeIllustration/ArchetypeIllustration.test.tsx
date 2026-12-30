import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { ArchetypeIllustration } from "./ArchetypeIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const queryRanking = () =>
  screen.queryByTestId("archetype-illustration-ranking");

describe("<ArchetypeIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("shows the leader, then fades in the ranking that held its place under it", () => {
      renderWithI18n(<ArchetypeIllustration />);

      expect(queryRanking()).toHaveAttribute("data-state", "closed");
      expect(queryRanking()).toHaveClass("opacity-0");
      advance(1600);
      expect(queryRanking()).toHaveAttribute("data-state", "open");
      expect(queryRanking()).toHaveClass("opacity-100");
    });
  });

  describe("given reduced motion", () => {
    it("shows the leader with the ranking open, each bar shorter than the one above", () => {
      renderWithI18n(<ArchetypeIllustration />);

      const widths = screen
        .getAllByTestId("universal-axis-fill-start")
        .map((fill) => Number.parseFloat(fill.style.width));

      expect(widths).toEqual([85, 55, 30]);
      expect(queryRanking()).toHaveClass("border-t");
    });
  });

  describe("given any step", () => {
    it("is one image named by what it shows", () => {
      renderWithI18n(<ArchetypeIllustration />);

      expect(
        screen.getByRole("img", {
          name: "Najbliższa orientacja prowadzi, pozostałe są uszeregowane pod nią.",
        }),
      ).not.toHaveTextContent(/./);
    });
  });
});
