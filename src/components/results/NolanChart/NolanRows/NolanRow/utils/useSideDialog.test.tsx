import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { NolanAxisDirection } from "@/components/results/ModuleDrawing/ModuleDrawing.types";

import { useSideDialog } from "./useSideDialog";

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

const renderSideDialog = (direction: NolanAxisDirection = "horizontal") =>
  renderHook(() => useSideDialog(direction), { wrapper });

describe("useSideDialog()", () => {
  describe("given a row", () => {
    it("starts closed", () => {
      expect(renderSideDialog().result.current.isOpen).toBe(false);
    });

    it.each([
      ["horizontal", "Co przesuwa Cię w lewo", "Co przesuwa Cię w prawo"],
      ["vertical", "Co przesuwa Cię w dół", "Co przesuwa Cię w górę"],
    ] as const)(
      "names the arrows of the %s axis by their direction",
      (direction, start, end) => {
        const { markActions } = renderSideDialog(direction).result.current;

        expect(markActions.start.label).toBe(start);
        expect(markActions.end.label).toBe(end);
      },
    );
  });

  describe("when an arrow is pressed", () => {
    it("opens the dialog for its side", () => {
      const { result } = renderSideDialog();

      act(() => result.current.markActions.end.onClick());

      expect(result.current).toMatchObject({ isOpen: true, side: "end" });
    });
  });

  describe("when the dialog is closed", () => {
    it("closes it and keeps the side, with the same close function", () => {
      const { result } = renderSideDialog();
      const { close } = result.current;

      act(() => result.current.markActions.end.onClick());
      act(() => result.current.close());

      expect(result.current).toMatchObject({ isOpen: false, side: "end" });
      expect(result.current.close).toBe(close);
    });
  });
});
