import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { useOrientationPicker } from "./useOrientationPicker";

const area = document.createElement("div");
const picker = document.createElement("div");
const opener = document.createElement("button");
const outside = document.createElement("div");

document.body.append(area, picker, outside);
area.append(opener);

const setup = () => {
  const hook = renderHook(() => useOrientationPicker());

  hook.result.current.areaRef.current = area;
  hook.result.current.pickerRef.current = picker;

  return hook;
};

describe("useOrientationPicker()", () => {
  afterEach(() => opener.blur());

  describe("when it is opened and closed", () => {
    it("gives the focus back to what opened it", () => {
      const { result } = setup();

      opener.focus();
      act(() => result.current.open());
      expect(result.current.isOpen).toBe(true);

      outside.tabIndex = -1;
      outside.focus();
      act(() => result.current.close());

      expect(result.current.isOpen).toBe(false);
      expect(document.activeElement).toBe(opener);
    });
  });

  describe("when the page is pressed while it is open", () => {
    it("stays open for a press on the end or the picker, and closes for one elsewhere", () => {
      const { result } = setup();

      act(() => result.current.open());
      act(() => {
        area.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
        picker.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      });
      expect(result.current.isOpen).toBe(true);

      act(() => {
        outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
      });
      expect(result.current.isOpen).toBe(false);
    });
  });

  describe("when nothing had the focus", () => {
    it("opens and closes without moving the focus", () => {
      const { result } = setup();

      (document.activeElement as HTMLElement | null)?.blur();
      act(() => result.current.open());
      act(() => result.current.close());

      expect(result.current.isOpen).toBe(false);
      expect(document.activeElement).toBe(document.body);
    });
  });
});
