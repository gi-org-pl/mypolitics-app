import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { GLOSSARY_ENTRIES } from "@/constants/glossary";

import { useGlossaryDrawer } from "./useGlossaryDrawer";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useGlossaryDrawer()", () => {
  describe("given no search", () => {
    it("lists every entry, with an id for the heading", () => {
      const { result } = renderHook(() => useGlossaryDrawer(vi.fn()), {
        wrapper,
      });

      expect(result.current.entries).toHaveLength(GLOSSARY_ENTRIES.length);
      expect(result.current.headingId).toBeTruthy();
    });
  });

  describe("when a search is typed", () => {
    it("narrows the entries", () => {
      const { result } = renderHook(() => useGlossaryDrawer(vi.fn()), {
        wrapper,
      });

      act(() => result.current.setSearch("kompas"));

      expect(result.current.entries.map(({ id }) => id)).toContain("compass");
      expect(result.current.entries.length).toBeLessThan(
        GLOSSARY_ENTRIES.length,
      );
    });
  });
});
