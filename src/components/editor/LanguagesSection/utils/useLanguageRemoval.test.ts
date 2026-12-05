import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useLanguageRemoval } from "./useLanguageRemoval";

describe("useLanguageRemoval()", () => {
  describe("when a removal is asked for and confirmed", () => {
    it("removes the language and closes", () => {
      const onRemove = vi.fn();
      const { result } = renderHook(() => useLanguageRemoval(onRemove));

      act(() => result.current.ask("en"));
      expect(result.current.pending).toBe("en");

      act(() => result.current.confirm());
      expect(onRemove).toHaveBeenCalledWith("en");
      expect(result.current.pending).toBeNull();
    });
  });

  describe("when it is cancelled", () => {
    it("removes nothing and closes", () => {
      const onRemove = vi.fn();
      const { result } = renderHook(() => useLanguageRemoval(onRemove));

      act(() => result.current.ask("en"));
      act(() => result.current.cancel());

      expect(onRemove).not.toHaveBeenCalled();
      expect(result.current.pending).toBeNull();
    });
  });

  describe("when a confirmation comes with nothing asked for", () => {
    it("removes nothing", () => {
      const onRemove = vi.fn();
      const { result } = renderHook(() => useLanguageRemoval(onRemove));

      act(() => result.current.confirm());

      expect(onRemove).not.toHaveBeenCalled();
    });
  });
});
