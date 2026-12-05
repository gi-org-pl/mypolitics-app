import { DndContext } from "@dnd-kit/core";
import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import { useDragSource } from "./useDragSource";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>
    <DndContext>{children}</DndContext>
  </I18nProvider>
);

describe("useDragSource()", () => {
  describe("given an orientation of the pool", () => {
    it("gives its grip the drag listeners, a ref and a name, and reports it is not dragged", () => {
      const { handleProps, isDragging, setNodeRef } = renderHook(
        () => useDragSource("a", "Rowerzysta"),
        {
          wrapper,
        },
      ).result.current;

      expect(handleProps).toMatchObject({
        role: "button",
        "aria-roledescription": "draggable",
        "aria-label": "Przeciągnij: Rowerzysta",
      });
      expect("onKeyDown" in handleProps).toBe(true);
      expect(handleProps.ref).toBeTypeOf("function");
      expect(setNodeRef).toBeTypeOf("function");
      expect(isDragging).toBe(false);
    });
  });
});
