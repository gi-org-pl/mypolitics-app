import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { renderWithInlineClose } from "@/utils/vitest/renderWithInlineClose";

import { KeepOrientationModal } from "./KeepOrientationModal";

const ENDS = [
  {
    side: "start" as const,
    orientations: [
      { id: "a", name: "Miasto pieszych" },
      { id: "b", name: "Rowerzysta" },
    ],
  },
  {
    side: "end" as const,
    orientations: [
      { id: "c", name: "Miasto kierowców" },
      { id: "d", name: "Kierowca" },
    ],
  },
];

const setup = () => {
  const handlers = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <KeepOrientationModal isOpen kind="compass_y" ends={ENDS} {...handlers} />,
  );

  return handlers;
};

describe("<KeepOrientationModal />", () => {
  describe("given two crowded ends", () => {
    it("asks which orientation stays, one group per end", () => {
      setup();

      expect(screen.getByText("Którą orientację zostawić?")).toBeTruthy();
      expect(screen.getByRole("group", { name: "Dół" })).toBeTruthy();
      expect(screen.getByRole("group", { name: "Góra" })).toBeTruthy();
    });
  });

  describe("when another orientation is picked and the change confirmed", () => {
    it("keeps the picked one and the first of the other end", () => {
      const { onConfirm } = setup();

      fireEvent.click(screen.getByRole("radio", { name: "Kierowca" }));
      fireEvent.click(screen.getByRole("button", { name: "Zmień typ" }));

      expect(onConfirm).toHaveBeenCalledWith({ start: "a", end: "d" });
    });
  });

  describe("when it is cancelled", () => {
    it("asks for nothing to change", () => {
      const { onConfirm, onCancel } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onConfirm).not.toHaveBeenCalled();
    });
  });

  describe("when the parent renders again with a new close callback", () => {
    it("leaves the focus where it was", () => {
      const { rerender } = renderWithInlineClose((close) => (
        <KeepOrientationModal
          isOpen
          kind="compass_y"
          ends={ENDS}
          onConfirm={vi.fn()}
          onCancel={close}
        />
      ));
      const control = screen.getByRole("radio", { name: "Kierowca" });

      control.focus();
      rerender();

      expect(control).toHaveFocus();
    });
  });
});
