import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useAccountSetupForm } from "./useAccountSetupForm";

// The controls the issues move focus to, as the step renders them.
const addControls = (ids: { age: string; terms: string }) => {
  for (const id of [ids.age, ids.terms]) {
    const control = document.createElement("button");
    control.id = id;
    document.body.append(control);
  }
};

describe("useAccountSetupForm()", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  describe("given a submit with something missing", () => {
    it("moves focus to the first missing item and hands nothing out", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        useAccountSetupForm({ isWaiting: false, onSubmit }),
      );
      addControls(result.current.ids);

      act(() => result.current.submit());

      expect(document.activeElement?.id).toBe(result.current.ids.age);
      expect(onSubmit).not.toHaveBeenCalled();
    });

    it("moves focus to the terms when only they are missing", () => {
      const { result } = renderHook(() =>
        useAccountSetupForm({ isWaiting: false, onSubmit: vi.fn() }),
      );
      addControls(result.current.ids);
      act(() => result.current.setIsAgeDeclared(true));

      act(() => result.current.submit());

      expect(document.activeElement?.id).toBe(result.current.ids.terms);
    });
  });

  describe("given a complete step", () => {
    it("hands the setup out and stops the native submit", () => {
      const onSubmit = vi.fn();
      const preventDefault = vi.fn();
      const { result } = renderHook(() =>
        useAccountSetupForm({ isWaiting: false, onSubmit }),
      );
      act(() => {
        result.current.setIsAgeDeclared(true);
        result.current.setHasAcceptedTerms(true);
      });

      act(() =>
        result.current.submit({ preventDefault } as unknown as Parameters<
          typeof result.current.submit
        >[0]),
      );

      expect(preventDefault).toHaveBeenCalledOnce();
      expect(onSubmit).toHaveBeenCalledWith({
        isAgeDeclared: true,
        hasAcceptedTerms: true,
      });
    });
  });

  describe("given the page is leaving", () => {
    it("ignores a submit", () => {
      const onSubmit = vi.fn();
      const { result } = renderHook(() =>
        useAccountSetupForm({ isWaiting: true, onSubmit }),
      );

      act(() => result.current.submit());

      expect(onSubmit).not.toHaveBeenCalled();
      expect(result.current.issues).toEqual([]);
    });
  });
});
