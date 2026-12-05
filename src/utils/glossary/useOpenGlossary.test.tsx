import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { GlossaryContext } from "./glossaryContext";
import { useOpenGlossary } from "./useOpenGlossary";

describe("useOpenGlossary()", () => {
  describe("inside the provider", () => {
    it("returns its opener", () => {
      const open = vi.fn();
      const wrapper = ({ children }: { children: ReactNode }) => (
        <GlossaryContext value={open}>{children}</GlossaryContext>
      );

      expect(renderHook(useOpenGlossary, { wrapper }).result.current).toBe(
        open,
      );
    });
  });

  describe("outside it", () => {
    it("throws", () => {
      vi.spyOn(console, "error").mockImplementation(() => undefined);

      expect(() => renderHook(useOpenGlossary)).toThrow(
        /outside GlossaryProvider/,
      );
    });
  });
});
