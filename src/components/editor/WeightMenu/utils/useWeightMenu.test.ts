import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useWeightMenu } from "./useWeightMenu";

describe("useWeightMenu()", () => {
  describe("when toggled", () => {
    it("opens and closes", () => {
      const { result } = renderHook(useWeightMenu);

      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(true);

      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("when Escape is pressed while closed", () => {
    it("stays closed", () => {
      const { result } = renderHook(useWeightMenu);

      act(() => result.current.onKeyDown({ key: "Escape" } as never));

      expect(result.current.isOpen).toBe(false);
    });
  });
});
