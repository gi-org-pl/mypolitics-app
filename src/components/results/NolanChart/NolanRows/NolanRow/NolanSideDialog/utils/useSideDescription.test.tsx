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
  count: number,
) =>
  renderHook(() => useSideDescription(axisName, value, count), { wrapper })
    .result.current;

describe("useSideDescription()", () => {
  describe("given a side with one orientation and a value", () => {
    it("says the rounded value of the side on the named axis", () => {
      expect(describeSide("gospodarczo", 20.6, 1)).toBe(
        "Po tej stronie osi „gospodarczo” masz 21% punktów.",
      );
    });
  });

  describe("given a side with several orientations", () => {
    it("adds that their influences on the axis make up the value", () => {
      expect(describeSide("gospodarczo", 21, 3)).toBe(
        "Po tej stronie osi „gospodarczo” masz 21% punktów. Wpływ poszczególnych orientacji na oś sumuje się do tej liczby.",
      );
    });
  });

  describe("given a side without a value", () => {
    it("says there is no result yet", () => {
      expect(describeSide("gospodarczo", undefined, 2)).toBe(
        "Po tej stronie osi „gospodarczo” nie ma jeszcze wyniku.",
      );
    });
  });

  describe("given an axis without a name", () => {
    it("leaves the name out", () => {
      expect(describeSide("", 21, 1)).toBe(
        "Po tej stronie osi masz 21% punktów.",
      );
      expect(describeSide("", undefined, 1)).toBe(
        "Po tej stronie osi nie ma jeszcze wyniku.",
      );
    });
  });
});
