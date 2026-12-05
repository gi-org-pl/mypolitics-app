import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { useEditorTab } from "./useEditorTab";

const renderAt = (address: string) =>
  renderHook(() => ({ tab: useEditorTab(), location: useLocation() }), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
    ),
  });

describe("useEditorTab", () => {
  describe("given an address without a tab", () => {
    it("opens Podstawy", () => {
      const { result } = renderAt("/editor/1");

      expect(result.current.tab[0]).toBe("basics");
    });
  });

  describe("given an address with a tab", () => {
    it("opens that tab", () => {
      const { result } = renderAt("/editor/1?tab=results");

      expect(result.current.tab[0]).toBe("results");
    });
  });

  describe("given a tab the editor does not have", () => {
    it("opens Podstawy", () => {
      const { result } = renderAt("/editor/1?tab=other");

      expect(result.current.tab[0]).toBe("basics");
    });
  });

  describe("when the tab changes", () => {
    it("writes it to the address and keeps the other parameters", () => {
      const { result } = renderAt("/editor/1?lang=pl");

      act(() => result.current.tab[1]("questions"));

      expect(result.current.tab[0]).toBe("questions");
      expect(result.current.location.search).toBe("?lang=pl&tab=questions");
    });
  });
});
