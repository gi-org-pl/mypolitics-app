import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

import { useDragAnnouncements } from "./useDragAnnouncements";

const entry = (label?: string) => ({
  id: label ?? "x",
  data: { current: label ? { label } : undefined },
});

describe("useDragAnnouncements()", () => {
  describe("during a drag", () => {
    it("names what is dragged and where, at every step", () => {
      const { announcements, screenReaderInstructions } = renderHook(
        useDragAnnouncements,
        {
          wrapper,
        },
      ).result.current;
      const active = entry("Rowerzysta");
      const over = entry("Zgadzam się");

      expect(screenReaderInstructions.draggable).toContain("spację");
      expect(announcements.onDragStart({ active } as never)).toBe(
        "Podniesiono: Rowerzysta.",
      );
      expect(announcements.onDragOver({ active, over } as never)).toBe(
        "Rowerzysta nad: Zgadzam się.",
      );
      expect(announcements.onDragOver({ active, over: null } as never)).toBe(
        "Rowerzysta poza miejscem upuszczenia.",
      );
      expect(announcements.onDragEnd({ active, over } as never)).toBe(
        "Upuszczono Rowerzysta na: Zgadzam się.",
      );
      expect(announcements.onDragEnd({ active, over: null } as never)).toBe(
        "Odłożono: Rowerzysta.",
      );
      expect(announcements.onDragCancel({ active: entry() } as never)).toBe(
        "Anulowano przeciąganie: .",
      );
    });
  });

  describe("when an orientation is over a slot that holds it already", () => {
    it("says that it is there, and that dropping it changes nothing", () => {
      const { announcements } = renderHook(useDragAnnouncements, {
        wrapper,
      }).result.current;
      const active = {
        id: "orientation:a",
        data: {
          current: {
            kind: "orientation",
            orientationId: "a",
            label: "Rowerzysta",
          },
        },
      };
      const over = {
        id: "slot:agree",
        data: {
          current: {
            kind: "slot",
            targetId: "agree",
            label: "Zgadzam się",
            orientationIds: ["a"],
          },
        },
      };

      expect(announcements.onDragOver({ active, over } as never)).toBe(
        "Rowerzysta nad: Zgadzam się, już tu jest.",
      );
      expect(announcements.onDragEnd({ active, over } as never)).toBe(
        "Rowerzysta już jest w: Zgadzam się. Nic nie zmieniono.",
      );
    });
  });
});
