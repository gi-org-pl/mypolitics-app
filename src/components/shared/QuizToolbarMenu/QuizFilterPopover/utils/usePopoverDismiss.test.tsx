import { fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";
import { describe, expect, it, vi } from "vitest";

import { usePopoverDismiss } from "./usePopoverDismiss";

const Harness = ({ onClose }: { onClose: () => void }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { panelRef, onKeyDown } = usePopoverDismiss(buttonRef, onClose);

  return (
    <>
      <button ref={buttonRef} type="button">
        Filtry
      </button>
      <div ref={panelRef} onKeyDown={onKeyDown}>
        <button type="button">Wewnątrz</button>
      </div>
      <p>Poza</p>
      <button type="button">Dalej</button>
    </>
  );
};

describe("usePopoverDismiss()", () => {
  describe("when Escape is pressed inside the panel", () => {
    it("closes it and gives the focus back to the button", () => {
      const onClose = vi.fn();

      render(<Harness onClose={onClose} />);
      fireEvent.keyDown(screen.getByRole("button", { name: "Wewnątrz" }), {
        key: "Escape",
      });

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("button", { name: "Filtry" })).toHaveFocus();
    });
  });

  describe("when another key is pressed", () => {
    it("keeps it open", () => {
      const onClose = vi.fn();

      render(<Harness onClose={onClose} />);
      fireEvent.keyDown(screen.getByRole("button", { name: "Wewnątrz" }), {
        key: "Tab",
      });

      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe("when something outside is pressed", () => {
    it("closes it", () => {
      const onClose = vi.fn();

      render(<Harness onClose={onClose} />);
      fireEvent.pointerDown(screen.getByText("Poza"));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the focus goes to something outside", () => {
    it("closes it and leaves the focus there", () => {
      const onClose = vi.fn();

      render(<Harness onClose={onClose} />);
      screen.getByRole("button", { name: "Wewnątrz" }).focus();

      expect(onClose).not.toHaveBeenCalled();

      screen.getByRole("button", { name: "Dalej" }).focus();

      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("button", { name: "Dalej" })).toHaveFocus();
    });
  });

  describe("when the panel or the button is pressed", () => {
    it("leaves it to them", () => {
      const onClose = vi.fn();

      render(<Harness onClose={onClose} />);
      fireEvent.pointerDown(screen.getByRole("button", { name: "Wewnątrz" }));
      fireEvent.pointerDown(screen.getByRole("button", { name: "Filtry" }));

      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
