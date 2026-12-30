import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useFiltersDisclosure } from "./useFiltersDisclosure";

describe("useFiltersDisclosure()", () => {
  describe("at first", () => {
    it("is closed, with an id", () => {
      const { result } = renderHook(() => useFiltersDisclosure());

      expect(result.current.isOpen).toBe(false);
      expect(result.current.id).not.toBe("");
    });
  });

  describe("when it is toggled twice", () => {
    it("opens and closes", () => {
      const { result } = renderHook(() => useFiltersDisclosure());

      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(true);

      act(() => result.current.toggle());
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("when it is closed from outside", () => {
    it("closes and leaves the focus where it went", () => {
      const { result } = renderHook(() => useFiltersDisclosure());
      const button = document.createElement("button");

      document.body.append(button);
      result.current.buttonRef.current = button;

      act(() => result.current.toggle());
      act(() => result.current.close());

      expect(result.current.isOpen).toBe(false);
      expect(button).not.toHaveFocus();
      button.remove();
    });
  });

  describe("when it is finished", () => {
    it("closes and focuses the button", () => {
      const { result } = renderHook(() => useFiltersDisclosure());
      const button = document.createElement("button");

      document.body.append(button);
      result.current.buttonRef.current = button;

      act(() => result.current.toggle());
      act(() => result.current.finish());

      expect(result.current.isOpen).toBe(false);
      expect(button).toHaveFocus();
      button.remove();
    });
  });
});
