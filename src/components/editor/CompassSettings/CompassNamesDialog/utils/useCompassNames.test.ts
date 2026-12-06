import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useCompassNames } from "./useCompassNames";

const MODULE = {
  values: [{ key: "label.centre", value: { pl: "Centrum" } }],
};

describe("useCompassNames", () => {
  describe("given a module", () => {
    it("starts with its names, the moderate level and no active corner", () => {
      const { result } = renderHook(() => useCompassNames(MODULE, "pl"));

      expect(result.current.names.centre).toBe("Centrum");
      expect(result.current.level).toBe("moderate");
      expect(result.current.activeCorner).toBeUndefined();
      expect(result.current.toChanges()).toEqual([]);
    });
  });

  describe("when a name is typed", () => {
    it("keeps the others and reports the change", () => {
      const { result } = renderHook(() => useCompassNames(MODULE, "pl"));

      act(() => result.current.setName("topLeftModerate", "Lewa"));

      expect(result.current.names.centre).toBe("Centrum");
      expect(result.current.names.topLeftModerate).toBe("Lewa");
      expect(result.current.toChanges()).toEqual([
        { key: "label.topLeftModerate", value: { pl: "Lewa" } },
      ]);
    });
  });

  describe("when the level and the active corner are set", () => {
    it("holds them", () => {
      const { result } = renderHook(() => useCompassNames(MODULE, "pl"));

      act(() => {
        result.current.setLevel("extreme");
        result.current.setActiveCorner("bottomLeft");
      });

      expect(result.current.level).toBe("extreme");
      expect(result.current.activeCorner).toBe("bottomLeft");
    });
  });
});
