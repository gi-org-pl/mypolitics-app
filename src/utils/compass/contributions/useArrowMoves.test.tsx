import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { ResolvedCategoryArrow } from "@/types/results";

import { RESULT_ARROWS } from "./resolvedContributions.fixtures";
import { useArrowMoves } from "./useArrowMoves";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const describeArrow = (arrow: ResolvedCategoryArrow): string =>
  renderHook(() => useArrowMoves(), { wrapper }).result.current(arrow);

describe("useArrowMoves()", () => {
  describe("given an arrow with a move along each axis", () => {
    it("names both, the horizontal one first", () => {
      expect(describeArrow(RESULT_ARROWS[0])).toBe(
        "lekko w prawo i wyraźnie w dół",
      );
      expect(describeArrow(RESULT_ARROWS[2])).toBe(
        "wyraźnie w lewo i lekko w dół",
      );
    });
  });

  describe("given an arrow along one axis", () => {
    it("names that one", () => {
      expect(describeArrow({ ...RESULT_ARROWS[0], horizontal: null })).toBe(
        "wyraźnie w dół",
      );
    });
  });

  describe("given an arrow whose moves are too small to name on their own", () => {
    it("names the larger one as slight", () => {
      expect(
        describeArrow({
          ...RESULT_ARROWS[0],
          from: { x: 0, y: 0 },
          to: { x: 0.015, y: 0.012 },
          horizontal: null,
          vertical: null,
        }),
      ).toBe("lekko w prawo");
    });
  });
});
