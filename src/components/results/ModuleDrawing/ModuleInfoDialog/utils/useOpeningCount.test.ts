import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useOpeningCount } from "./useOpeningCount";

const renderCount = (isOpen: boolean) =>
  renderHook((props: { isOpen: boolean }) => useOpeningCount(props.isOpen), {
    initialProps: { isOpen },
  });

describe("useOpeningCount()", () => {
  describe("when the dialog closes", () => {
    it("keeps the count, so what it keys stays while the dialog fades out", () => {
      const { result, rerender } = renderCount(true);
      const opened = result.current;

      rerender({ isOpen: false });

      expect(result.current).toBe(opened);
    });
  });

  describe("when the dialog opens again", () => {
    it("counts one more opening", () => {
      const { result, rerender } = renderCount(true);
      const opened = result.current;

      rerender({ isOpen: false });
      rerender({ isOpen: true });

      expect(result.current).toBe(opened + 1);
    });
  });

  describe("while nothing changes", () => {
    it("keeps the count", () => {
      const { result, rerender } = renderCount(true);
      const opened = result.current;

      rerender({ isOpen: true });

      expect(result.current).toBe(opened);
    });
  });
});
