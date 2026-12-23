import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { useDialogFocus } from "./useDialogFocus";

const Dialog = ({
  onEscape,
  withControls = true,
  isActive,
}: {
  onEscape: () => void;
  withControls?: boolean;
  isActive?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isLong, setIsLong] = useState(false);
  const onKeyDown = useDialogFocus(ref, onEscape, isActive);

  return (
    <div ref={ref} tabIndex={-1} aria-label="dialog" onKeyDown={onKeyDown}>
      {withControls && (
        <>
          <button type="button">first</button>
          <button type="button" onClick={() => setIsLong(true)}>
            grow
          </button>
          {isLong && <button type="button">added</button>}
        </>
      )}
    </div>
  );
};

const Page = ({
  isOpen,
  onEscape,
}: {
  isOpen: boolean;
  onEscape: () => void;
}) => (
  <>
    <button type="button">opener</button>
    {isOpen && <Dialog onEscape={onEscape} />}
  </>
);

describe("useDialogFocus()", () => {
  describe("given the dialog opens", () => {
    it("focuses the dialog and stops the page from scrolling", () => {
      render(<Dialog onEscape={vi.fn()} />);

      expect(screen.getByLabelText("dialog")).toHaveFocus();
      expect(document.body.style.overflow).toBe("hidden");
    });
  });

  describe("given the dialog closes", () => {
    it("gives focus back to the opener and lets the page scroll", () => {
      const { rerender } = render(<Page isOpen={false} onEscape={vi.fn()} />);
      screen.getByText("opener").focus();
      rerender(<Page isOpen onEscape={vi.fn()} />);

      rerender(<Page isOpen={false} onEscape={vi.fn()} />);

      expect(screen.getByText("opener")).toHaveFocus();
      expect(document.body.style.overflow).toBe("");
    });
  });

  describe("given the focused control disappears", () => {
    it("moves focus back to the dialog", async () => {
      render(<Dialog onEscape={vi.fn()} />);
      const grow = screen.getByText("grow");
      grow.focus();

      grow.remove();
      screen.getByText("first").remove();
      await waitFor(() =>
        expect(screen.getByLabelText("dialog")).toHaveFocus(),
      );
    });
  });

  describe("given Escape", () => {
    it("asks to close", () => {
      const onEscape = vi.fn();
      render(<Dialog onEscape={onEscape} />);

      fireEvent.keyDown(screen.getByLabelText("dialog"), { key: "Escape" });

      expect(onEscape).toHaveBeenCalledOnce();
    });
  });

  describe("given Tab on the last control", () => {
    it("wraps to the first, also after the content changed", () => {
      render(<Dialog onEscape={vi.fn()} />);
      fireEvent.click(screen.getByText("grow"));
      screen.getByText("added").focus();

      fireEvent.keyDown(screen.getByText("added"), { key: "Tab" });

      expect(screen.getByText("first")).toHaveFocus();
    });
  });

  describe("given Shift+Tab on the first control or on the dialog", () => {
    it("wraps to the last", () => {
      render(<Dialog onEscape={vi.fn()} />);

      fireEvent.keyDown(screen.getByLabelText("dialog"), {
        key: "Tab",
        shiftKey: true,
      });

      expect(screen.getByText("grow")).toHaveFocus();
    });
  });

  describe("given Tab in the middle", () => {
    it("leaves it to the browser", () => {
      render(<Dialog onEscape={vi.fn()} />);
      screen.getByText("first").focus();

      const isNotPrevented = fireEvent.keyDown(screen.getByText("first"), {
        key: "Tab",
      });

      expect(isNotPrevented).toBe(true);
    });
  });

  describe("given a dialog with no controls", () => {
    it("keeps focus where it is on Tab", () => {
      render(<Dialog onEscape={vi.fn()} withControls={false} />);

      const isNotPrevented = fireEvent.keyDown(
        screen.getByLabelText("dialog"),
        {
          key: "Tab",
        },
      );

      expect(isNotPrevented).toBe(false);
    });
  });

  describe("given another dialog takes its place", () => {
    it("moves the focus to the new one, which gives it back to the first opener", () => {
      const renderStep = (step?: string) => (
        <>
          <button type="button">opener</button>
          {step && <Dialog key={step} onEscape={vi.fn()} />}
        </>
      );
      const { rerender } = render(renderStep());
      screen.getByText("opener").focus();
      rerender(renderStep("types"));

      rerender(renderStep("settings"));
      expect(screen.getByLabelText("dialog")).toHaveFocus();

      rerender(renderStep());
      expect(screen.getByText("opener")).toHaveFocus();
    });
  });

  describe("given it is not a dialog now", () => {
    it("leaves the focus, the page and the keys alone", () => {
      const onEscape = vi.fn();
      render(<Dialog onEscape={onEscape} isActive={false} />);
      const last = screen.getByText("grow");

      expect(document.body).toHaveFocus();
      expect(document.body.style.overflow).toBe("");

      last.focus();
      fireEvent.keyDown(last, { key: "Escape" });

      expect(onEscape).not.toHaveBeenCalled();
      expect(fireEvent.keyDown(last, { key: "Tab" })).toBe(true);
    });

    it("takes the focus once it becomes one, and gives it back after", () => {
      const { rerender } = render(
        <>
          <button type="button">opener</button>
          <Dialog onEscape={vi.fn()} isActive={false} />
        </>,
      );
      screen.getByText("opener").focus();

      rerender(
        <>
          <button type="button">opener</button>
          <Dialog onEscape={vi.fn()} isActive />
        </>,
      );
      expect(screen.getByLabelText("dialog")).toHaveFocus();

      rerender(
        <>
          <button type="button">opener</button>
          <Dialog onEscape={vi.fn()} isActive={false} />
        </>,
      );
      expect(screen.getByText("opener")).toHaveFocus();
    });
  });

  describe("given another key", () => {
    it("does nothing", () => {
      const onEscape = vi.fn();
      render(<Dialog onEscape={onEscape} />);

      fireEvent.keyDown(screen.getByLabelText("dialog"), { key: "Enter" });

      expect(onEscape).not.toHaveBeenCalled();
    });
  });
});
