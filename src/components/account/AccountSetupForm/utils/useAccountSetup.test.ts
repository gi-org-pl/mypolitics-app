import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useAccountSetup } from "./useAccountSetup";

describe("useAccountSetup()", () => {
  describe("given the step opens", () => {
    it("has both boxes unticked and shows no issue yet", () => {
      const { result } = renderHook(() => useAccountSetup());

      expect(result.current).toMatchObject({
        isAgeDeclared: false,
        hasAcceptedTerms: false,
        issues: [],
      });
    });
  });

  describe("given a submit with nothing ticked", () => {
    it("returns both issues in the order of the step and shows them", () => {
      const { result } = renderHook(() => useAccountSetup());

      let outcome: ReturnType<typeof result.current.submit> | undefined;
      act(() => {
        outcome = result.current.submit();
      });

      expect(outcome).toEqual(["age-not-declared", "terms-not-accepted"]);
      expect(result.current.issues).toEqual([
        "age-not-declared",
        "terms-not-accepted",
      ]);
    });
  });

  describe("given both boxes ticked", () => {
    it("returns the complete setup", () => {
      const { result } = renderHook(() => useAccountSetup());
      act(() => {
        result.current.setIsAgeDeclared(true);
        result.current.setHasAcceptedTerms(true);
      });

      let outcome: ReturnType<typeof result.current.submit> | undefined;
      act(() => {
        outcome = result.current.submit();
      });

      expect(outcome).toEqual({ isAgeDeclared: true, hasAcceptedTerms: true });
      expect(result.current.issues).toEqual([]);
    });
  });
});
