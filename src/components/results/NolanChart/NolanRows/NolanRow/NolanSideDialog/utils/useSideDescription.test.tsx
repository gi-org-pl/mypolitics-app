import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useSideDescription } from "./useSideDescription";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const describeSide = (
  axisName: string,
  value: number | undefined,
  isSumOfInfluences: boolean,
) =>
  renderHook(() => useSideDescription(axisName, value, isSumOfInfluences), {
    wrapper,
  }).result.current;

describe("useSideDescription()", () => {
  describe("given a side with a value", () => {
    it("says the rounded value of the side on the named axis", () => {
      expect(describeSide("gospodarczo", 20.6, false)).toBe(
        "Po tej stronie osi „gospodarczo” wynik to 21% możliwych punktów.",
      );
    });
  });

  describe("given a side that several orientations make up", () => {
    it("adds that their influences on the axis make up the value", () => {
      expect(describeSide("gospodarczo", 21, true)).toBe(
        "Po tej stronie osi „gospodarczo” wynik to 21% możliwych punktów. Wpływ poszczególnych orientacji na oś sumuje się do tej liczby.",
      );
    });
  });

  describe("given a side without a value", () => {
    it("says there is no result yet", () => {
      expect(describeSide("gospodarczo", undefined, false)).toBe(
        "Po tej stronie osi „gospodarczo” nie ma jeszcze wyniku.",
      );
    });
  });

  describe("given an axis without a name", () => {
    it("leaves the name out", () => {
      expect(describeSide("", 21, false)).toBe(
        "Po tej stronie osi wynik to 21% możliwych punktów.",
      );
      expect(describeSide("", undefined, false)).toBe(
        "Po tej stronie osi nie ma jeszcze wyniku.",
      );
    });
  });
});
