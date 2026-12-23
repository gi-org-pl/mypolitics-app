import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { ResolvedCategoryArrow } from "@/types/results";

import { NOTHING_MOVED, RESULT_ARROWS } from "./resolvedContributions.fixtures";
import { useContributionsDescription } from "./useContributionsDescription";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const describeMap = (arrows: ResolvedCategoryArrow[]): string =>
  renderHook(() => useContributionsDescription(arrows), { wrapper }).result
    .current;

describe("useContributionsDescription()", () => {
  describe("given the arrows of a result", () => {
    it("says per drawn arrow its number, its category and how it moved the taker", () => {
      expect(describeMap(RESULT_ARROWS)).toBe(
        "1. Światopogląd: lekko w prawo i wyraźnie w dół. 2. Gospodarka: wyraźnie w lewo i lekko w dół.",
      );
    });
  });

  describe("given arrows of which none is drawn", () => {
    it("says that the answers hardly moved the position", () => {
      expect(describeMap(NOTHING_MOVED.arrows)).toBe(
        "Odpowiedzi prawie nie przesunęły pozycji.",
      );
    });
  });
});
