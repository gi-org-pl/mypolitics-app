import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { useGroupDescription } from "./useGroupDescription";

const group = [
  {
    orientation: createOrientation("a", "Znajomy A"),
    value: 41.6,
  },
  { orientation: createOrientation("b", "Znajomy B") },
];

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const describeGroup = (showValues: boolean) =>
  renderHook(() => useGroupDescription(group, showValues), { wrapper }).result
    .current;

describe("useGroupDescription()", () => {
  describe("given a bar that shows numbers", () => {
    it("names every friend with their rounded value, or alone without one", () => {
      expect(describeGroup(true)).toEqual([
        "porównanie z Znajomy A: 42%",
        "porównanie z Znajomy B",
      ]);
    });
  });

  describe("given a bar without numbers", () => {
    it("names every friend alone", () => {
      expect(describeGroup(false)).toEqual([
        "porównanie z Znajomy A",
        "porównanie z Znajomy B",
      ]);
    });
  });
});
