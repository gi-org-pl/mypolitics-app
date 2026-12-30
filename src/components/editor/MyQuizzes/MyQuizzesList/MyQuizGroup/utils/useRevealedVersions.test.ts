import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useRevealedVersions } from "./useRevealedVersions";

const setup = (hasReason: boolean) =>
  renderHook((reason: boolean) => useRevealedVersions(reason), {
    initialProps: hasReason,
  });

describe("useRevealedVersions()", () => {
  describe("given no reason to show the versions", () => {
    it("opens and closes them as the author asks", () => {
      const { result } = setup(false);

      expect(result.current.isOpen).toBe(false);
      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(true);
      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("given a reason to show them", () => {
    it("has them open until the author closes them", () => {
      const { result } = setup(true);

      expect(result.current.isOpen).toBe(true);
      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("when a reason comes and goes", () => {
    it("opens and closes them with it", () => {
      const { result, rerender } = setup(false);

      rerender(true);
      expect(result.current.isOpen).toBe(true);
      rerender(false);
      expect(result.current.isOpen).toBe(false);
    });
  });
});
