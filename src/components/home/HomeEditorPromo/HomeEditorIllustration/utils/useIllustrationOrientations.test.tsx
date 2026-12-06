import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { PLACEHOLDER_COLORS } from "@/constants/illustration";

import { useIllustrationOrientations } from "./useIllustrationOrientations";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useIllustrationOrientations()", () => {
  describe("given the page in its source language", () => {
    it("names the two orientations of the pool, each in a colour of the brand", () => {
      const { result } = renderHook(() => useIllustrationOrientations(), {
        wrapper,
      });

      expect(result.current).toEqual({
        first: {
          id: "cyclist",
          name: "Rowerzysta",
          color: PLACEHOLDER_COLORS.turquoise,
        },
        second: {
          id: "driver",
          name: "Kierowca",
          color: PLACEHOLDER_COLORS.purple,
        },
      });
    });
  });
});
