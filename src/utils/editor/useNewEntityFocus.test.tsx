import { act, renderHook } from "@testing-library/react";
import { useLayoutEffect } from "react";
import { afterEach, describe, expect, it } from "vitest";

import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";

import { useNewEntityFocus } from "./useNewEntityFocus";

const addEntity = (id: string, value = "Pa") => {
  const entity = document.createElement("div");
  const field = document.createElement("textarea");

  entity.setAttribute(EDITOR_ENTITY_ATTRIBUTE, id);
  field.value = value;
  entity.append(field);
  document.body.append(entity);

  return field;
};

describe("useNewEntityFocus()", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  describe("given an entity waited for that is among the ids", () => {
    it("focuses its text field with the caret at the end", () => {
      const field = addEntity("q1");
      const { result } = renderHook(() => useNewEntityFocus(["q1"]));

      act(() => result.current("q1"));

      expect(field).toHaveFocus();
      expect(field.selectionStart).toBe(2);
      expect(field.selectionEnd).toBe(2);
    });

    it("focuses it before the page is shown, so no key falls in between", () => {
      const field = addEntity("q1");
      const focused: (Element | null)[] = [];
      const { result } = renderHook(() => {
        const setFocusId = useNewEntityFocus(["q1"]);

        useLayoutEffect(() => {
          focused.push(document.activeElement);
        });

        return setFocusId;
      });

      focused.length = 0;
      act(() => result.current("q1"));

      expect(focused[0]).toBe(field);
    });

    it("focuses only once", () => {
      const field = addEntity("q1");
      const { result, rerender } = renderHook(
        ({ ids }) => useNewEntityFocus(ids),
        { initialProps: { ids: ["q1"] } },
      );

      act(() => result.current("q1"));
      field.blur();
      rerender({ ids: ["q1", "q2"] });

      expect(field).not.toHaveFocus();
    });
  });

  describe("given an entity that is not among the ids", () => {
    it("focuses nothing", () => {
      const field = addEntity("q1");
      const { result } = renderHook(() => useNewEntityFocus(["q2"]));

      act(() => result.current("q1"));

      expect(field).not.toHaveFocus();
    });

    it("focuses its field when a later render includes it", () => {
      const field = addEntity("q1");
      const { result, rerender } = renderHook(
        ({ ids }) => useNewEntityFocus(ids),
        { initialProps: { ids: [] as string[] } },
      );

      act(() => result.current("q1"));
      expect(field).not.toHaveFocus();

      rerender({ ids: ["q1"] });

      expect(field).toHaveFocus();
    });
  });

  describe("given an entity among the ids that has no text field on the page", () => {
    it("moves the focus nowhere", () => {
      const { result } = renderHook(() => useNewEntityFocus(["q1"]));

      act(() => result.current("q1"));

      expect(document.body).toHaveFocus();
    });
  });

  describe("given nothing waited for", () => {
    it("focuses nothing", () => {
      const field = addEntity("q1");

      renderHook(() => useNewEntityFocus(["q1"]));

      expect(field).not.toHaveFocus();
    });
  });
});
