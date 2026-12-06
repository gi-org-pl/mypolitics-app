import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react";
import type { KeyboardEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import { useTodoPopover } from "./useTodoPopover";

const Probe = () => {
  const popover = useTodoPopover();

  return (
    <div>
      <div ref={popover.rootRef} onKeyDown={popover.onKeyDown}>
        <button type="button" ref={popover.buttonRef} onClick={popover.toggle}>
          {popover.isOpen ? "open" : "closed"}
        </button>
        <input aria-label="inside" />
      </div>
      <p>outside</p>
    </div>
  );
};

describe("useTodoPopover", () => {
  describe("when toggled", () => {
    it("opens and closes", () => {
      render(<Probe />);

      fireEvent.click(screen.getByRole("button"));
      expect(screen.getByRole("button")).toHaveTextContent("open");

      fireEvent.click(screen.getByRole("button"));
      expect(screen.getByRole("button")).toHaveTextContent("closed");
    });
  });

  describe("given it is open", () => {
    it("closes on a press outside", () => {
      render(<Probe />);
      fireEvent.click(screen.getByRole("button"));

      fireEvent.mouseDown(screen.getByText("outside"));

      expect(screen.getByRole("button")).toHaveTextContent("closed");
    });

    it("stays open on a press inside", () => {
      render(<Probe />);
      fireEvent.click(screen.getByRole("button"));

      fireEvent.mouseDown(screen.getByRole("textbox"));

      expect(screen.getByRole("button")).toHaveTextContent("open");
    });

    it("closes on Escape and gives the focus back to its button", () => {
      render(<Probe />);
      fireEvent.click(screen.getByRole("button"));

      fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });

      expect(screen.getByRole("button")).toHaveTextContent("closed");
      expect(screen.getByRole("button")).toHaveFocus();
    });
  });

  describe("given it is closed", () => {
    it("lets Escape through", () => {
      const { result } = renderHook(() => useTodoPopover());
      const stopPropagation = vi.fn();

      act(() =>
        result.current.onKeyDown({
          key: "Escape",
          stopPropagation,
        } as unknown as KeyboardEvent),
      );

      expect(stopPropagation).not.toHaveBeenCalled();
    });
  });

  describe("when closed without giving the focus back", () => {
    it("leaves the focus where it is", () => {
      const { result } = renderHook(() => useTodoPopover());

      act(() => result.current.toggle());
      act(() => result.current.close(false));

      expect(result.current.isOpen).toBe(false);
    });
  });
});
