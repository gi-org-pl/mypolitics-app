import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useCategoryName } from "./useCategoryName";

const wrapper = ({ children }: { children: ReactNode }) =>
  createElement(I18nProvider, { i18n }, children);

describe("useCategoryName()", () => {
  describe("given a category, one without a name or none", () => {
    it.each([
      [{ name: "Transport" }, "Transport"],
      [{ name: "" }, "Kategoria bez nazwy"],
      [{ name: "  " }, "Kategoria bez nazwy"],
      [undefined, "Bez kategorii"],
    ])("names %j as %j", (category, name) => {
      const { result } = renderHook(useCategoryName, { wrapper });

      expect(result.current(category)).toBe(name);
    });
  });
});
