import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useOnceTrue } from "./useOnceTrue";

describe("useOnceTrue()", () => {
  describe("given a condition that comes and goes", () => {
    it("stays true from the first time it held", () => {
      const { result, rerender } = renderHook(
        ({ condition }) => useOnceTrue(condition),
        { initialProps: { condition: false } },
      );

      expect(result.current).toBe(false);

      rerender({ condition: true });
      expect(result.current).toBe(true);

      rerender({ condition: false });
      expect(result.current).toBe(true);
    });
  });
});
