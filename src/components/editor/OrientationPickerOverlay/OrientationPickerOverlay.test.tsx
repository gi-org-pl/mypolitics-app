import { fireEvent, screen, within } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationPickerOverlay } from "./OrientationPickerOverlay";

const GROUPS = [
  {
    id: "pole",
    label: "Bieguny",
    orientations: [
      { id: "a", name: "Silny prezydent" },
      { id: "b", name: "Głos mieszkańców" },
    ],
  },
];

const setup = (
  props: Partial<Parameters<typeof OrientationPickerOverlay>[0]> = {},
) => {
  const handlers = { onDone: vi.fn(), onClose: vi.fn() };
  const pickerRef = createRef<HTMLElement>();

  renderWithI18n(
    <OrientationPickerOverlay
      pickerRef={pickerRef}
      align="end"
      targetName="Kto decyduje? · Prawa strona"
      groups={GROUPS}
      excludedIds={["a"]}
      selectedIds={["b"]}
      isSingle
      isPhone={false}
      {...handlers}
      {...props}
    />,
  );

  return { ...handlers, pickerRef };
};

describe("<OrientationPickerOverlay />", () => {
  describe("on a computer, for a regular end", () => {
    it("is a focused popover at the end's edge, picking one, without the other end's orientation", () => {
      const { onDone, pickerRef } = setup();

      expect(pickerRef.current?.className).toContain("end-0");
      expect(document.activeElement).toBe(pickerRef.current);
      expect(screen.getByText("Wybierz dla")).toBeTruthy();
      expect(screen.queryByText("Silny prezydent")).toBeNull();
      expect(
        screen.queryByRole("button", { name: "Usuń orientację" }),
      ).toBeNull();

      fireEvent.click(screen.getByRole("radio", { name: "Głos mieszkańców" }));

      expect(onDone).toHaveBeenCalledWith(["b"]);
    });

    it("keeps to the start edge at the start", () => {
      const { pickerRef } = setup({ align: "start" });

      expect(pickerRef.current?.className).toContain("start-0");
    });
  });

  describe("for a compass end", () => {
    it("adds several with Gotowe", () => {
      const { onDone } = setup({ isSingle: false, excludedIds: [] });

      fireEvent.click(
        screen.getByRole("checkbox", { name: "Silny prezydent" }),
      );
      fireEvent.click(screen.getByRole("button", { name: "Gotowe (2)" }));

      expect(screen.getByText("Dodaj do")).toBeTruthy();
      expect(onDone).toHaveBeenCalledWith(["b", "a"]);
    });
  });

  describe("when Escape is pressed", () => {
    it("closes", () => {
      const { onClose, pickerRef } = setup();

      fireEvent.keyDown(pickerRef.current as HTMLElement, { key: "Escape" });
      fireEvent.keyDown(pickerRef.current as HTMLElement, { key: "a" });

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("on a phone", () => {
    it("is a dialog named after the place, with the focus kept inside", () => {
      const { onClose } = setup({ isPhone: true });
      const sheet = screen.getByRole("dialog", {
        name: "Wybierz dla Kto decyduje? · Prawa strona",
      });

      expect(sheet).toHaveAttribute("aria-modal", "true");
      expect(sheet).toHaveFocus();

      fireEvent.keyDown(sheet, { key: "Tab", shiftKey: true });
      expect(
        within(sheet).getByRole("button", { name: "Usuń orientację" }),
      ).toHaveFocus();

      fireEvent.keyDown(sheet, { key: "Escape" });
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("is a sheet over a dimmed page that closes when pressed", () => {
      const { onClose } = setup({ isPhone: true });

      fireEvent.click(screen.getByTestId("orientation-picker-backdrop"));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("removes a regular end's orientation", () => {
      const { onDone } = setup({ isPhone: true });

      fireEvent.click(screen.getByRole("button", { name: "Usuń orientację" }));

      expect(onDone).toHaveBeenCalledWith([]);
    });
  });
});
