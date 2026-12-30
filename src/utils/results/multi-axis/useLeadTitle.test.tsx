import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";
import type { AxisPair } from "@/components/results/MultiAxisChart/MultiAxisChart.types";
import type { AxisScale } from "@/types/axis";
import { createAxisPair } from "@/utils/vitest/createAxisPair";
import { useLeadTitle } from "./useLeadTitle";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const getTitle = (axis: AxisPair, scale?: AxisScale) =>
  renderHook(() => useLeadTitle(axis, scale), { wrapper }).result.current;

describe("useLeadTitle()", () => {
  it("returns the name of the leading orientation", () => {
    expect(
      getTitle(createAxisPair("a", "Pacyfizm", "Militaryzm", 31, 69)),
    ).toBe("Militaryzm");
  });

  it("says that the sides are equal, by their rounded values", () => {
    expect(
      getTitle(createAxisPair("a", "Pacyfizm", "Militaryzm", 50, 50)),
    ).toBe("Remis");
    expect(
      getTitle(createAxisPair("a", "Pacyfizm", "Militaryzm", 50.4, 49.6)),
    ).toBe("Remis");
  });

  it("agrees with the numbers the bar shows, 50% to 50% and 52% to 48%", () => {
    const even = createAxisPair("a", "Pacyfizm", "Militaryzm", 51, 50);
    const uneven = createAxisPair("a", "Pacyfizm", "Militaryzm", 10.4, 9.6);

    expect(getTitle(even)).toBe("Remis");
    expect(getTitle(uneven)).toBe("Pacyfizm");
    expect(getTitle(even, "separate")).toBe("Pacyfizm");
    expect(getTitle(uneven, "separate")).toBe("Remis");
  });

  it("returns an empty title when the leading orientation has no name", () => {
    expect(getTitle(createAxisPair("a", "", "Militaryzm", 69, 31))).toBe("");
  });

  it("returns an empty title when a side has no result", () => {
    expect(getTitle(createAxisPair("a", "Pacyfizm", "Militaryzm"))).toBe("");
    expect(
      getTitle(createAxisPair("a", "Pacyfizm", "Militaryzm", undefined, 0)),
    ).toBe("");
    expect(getTitle({ id: "a" } as unknown as AxisPair)).toBe("");
  });
});
