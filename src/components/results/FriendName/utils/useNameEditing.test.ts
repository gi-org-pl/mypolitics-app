import { act, renderHook } from "@testing-library/react";
import type { FormEvent, KeyboardEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { useNameEditing } from "./useNameEditing";

const renderEditing = (onRename = vi.fn()) => ({
  onRename,
  ...renderHook(() => useNameEditing("Znajomy", onRename)),
});

const press = (key: string) =>
  ({ key, preventDefault: vi.fn() }) as unknown as KeyboardEvent;

describe("useNameEditing()", () => {
  describe("before editing", () => {
    it("is not editing", () => {
      const { result } = renderEditing();

      expect(result.current.isEditing).toBe(false);
    });
  });

  describe("when editing starts", () => {
    it("opens the field with the name in it", () => {
      const { result } = renderEditing();

      act(() => result.current.start());

      expect(result.current.isEditing).toBe(true);
      expect(result.current.draft).toBe("Znajomy");
    });
  });

  describe("when the text is confirmed", () => {
    it("hands it over and closes the field, without sending the form", () => {
      const { result, onRename } = renderEditing();
      const event = { preventDefault: vi.fn() } as unknown as FormEvent;

      act(() => result.current.start());
      act(() => result.current.setDraft("Ola"));
      act(() => result.current.confirm(event));

      expect(onRename).toHaveBeenCalledWith("Ola");
      expect(event.preventDefault).toHaveBeenCalled();
      expect(result.current.isEditing).toBe(false);
    });
  });

  describe("when Escape is pressed", () => {
    it("closes the field and hands nothing over", () => {
      const { result, onRename } = renderEditing();

      act(() => result.current.start());
      act(() => result.current.setDraft("Ola"));
      act(() => result.current.cancelOnEscape(press("Escape")));

      expect(result.current.isEditing).toBe(false);
      expect(onRename).not.toHaveBeenCalled();
    });
  });

  describe("when another key is pressed", () => {
    it("keeps editing", () => {
      const { result } = renderEditing();

      act(() => result.current.start());
      act(() => result.current.cancelOnEscape(press("a")));

      expect(result.current.isEditing).toBe(true);
    });
  });

  describe("when the name is confirmed as it was", () => {
    it("hands nothing over, so a default name stays a default one", () => {
      const onRename = vi.fn();
      const { result } = renderHook(() =>
        useNameEditing("Znajomy B", onRename),
      );

      act(() => result.current.start());
      act(() => result.current.confirm());

      expect(onRename).not.toHaveBeenCalled();
      expect(result.current.isEditing).toBe(false);
    });
  });
});
