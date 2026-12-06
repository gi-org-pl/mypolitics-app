import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";

import { useMarkerField } from "./useMarkerField";

const { fallback, min, max } = RESULT_MODULE_VALUE_DEFINITIONS.marker;

describe("useMarkerField()", () => {
  describe("given a saved place", () => {
    it("is on, holds the place as text and is not refused", () => {
      const { result } = renderHook(() => useMarkerField(70, vi.fn()));

      expect(result.current).toMatchObject({
        isOn: true,
        text: "70",
        isRefused: false,
        min,
        max,
      });
    });
  });

  describe("given nothing saved", () => {
    it("is on at the default place", () => {
      const { result } = renderHook(() => useMarkerField(undefined, vi.fn()));

      expect(result.current.isOn).toBe(true);
      expect(result.current.text).toBe(String(fallback));
    });
  });

  describe("given a saved value that is not a number", () => {
    it("reads it as the default place", () => {
      const { result } = renderHook(() => useMarkerField({ pl: "x" }, vi.fn()));

      expect(result.current.text).toBe(String(fallback));
    });
  });

  describe("given the word that switches the marker off", () => {
    it("is off and keeps the default place in the box", () => {
      const { result } = renderHook(() => useMarkerField("none", vi.fn()));

      expect(result.current.isOn).toBe(false);
      expect(result.current.text).toBe(String(fallback));
    });
  });

  describe("when a place the key takes is typed", () => {
    it("writes it as a number, also with spaces around", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useMarkerField(50, onChange));

      act(() => result.current.onTextChange(" 70 "));

      expect(onChange).toHaveBeenCalledWith(70);
      expect(result.current.text).toBe(" 70 ");
      expect(result.current.isRefused).toBe(false);
    });
  });

  describe("when a place the key refuses is typed", () => {
    it.each([
      "150",
      "abc",
      "",
      "2.5",
      "-3",
    ])("keeps the text, says it is refused and writes nothing for '%s'", (typed) => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useMarkerField(50, onChange));

      act(() => result.current.onTextChange(typed));

      expect(onChange).not.toHaveBeenCalled();
      expect(result.current.text).toBe(typed);
      expect(result.current.isRefused).toBe(true);
    });

    it("stops being refused once a place the key takes is typed", () => {
      const { result } = renderHook(() => useMarkerField(50, vi.fn()));

      act(() => result.current.onTextChange("150"));
      act(() => result.current.onTextChange("60"));

      expect(result.current.isRefused).toBe(false);
    });
  });

  describe("when the marker is switched off", () => {
    it("writes the off word", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useMarkerField(50, onChange));

      act(() => result.current.onSwitch(false));

      expect(onChange).toHaveBeenCalledWith("none");
    });
  });

  describe("when the marker is switched on over a place the key takes", () => {
    it("writes the place in the box", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useMarkerField("none", onChange));

      act(() => result.current.onTextChange("0"));
      act(() => result.current.onSwitch(true));

      expect(onChange).toHaveBeenLastCalledWith(0);
    });
  });

  describe("when the marker is switched on over a place the key refuses", () => {
    it("restores the default place in the box and writes it", () => {
      const onChange = vi.fn();
      const { result } = renderHook(() => useMarkerField("none", onChange));

      act(() => result.current.onTextChange("abc"));
      act(() => result.current.onSwitch(true));

      expect(onChange).toHaveBeenLastCalledWith(fallback);
      expect(result.current.text).toBe(String(fallback));
      expect(result.current.isRefused).toBe(false);
    });
  });
});
