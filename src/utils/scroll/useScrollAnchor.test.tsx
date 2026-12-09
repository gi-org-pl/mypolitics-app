import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useScrollAnchor } from "./useScrollAnchor";

// Folds a long list above its control; the top of the control in the window
// is given by the test for each state.
const FoldedList = ({ tops }: { tops: [number, number] }) => {
  const [isOpen, setIsOpen] = useState(true);
  const holdScroll = useScrollAnchor(300);

  return (
    <button
      type="button"
      ref={(node) => {
        if (node) {
          node.getBoundingClientRect = () =>
            ({ top: isOpen ? tops[0] : tops[1] }) as DOMRect;
        }
      }}
      onClick={(event) => {
        holdScroll(event.currentTarget);
        setIsOpen(!isOpen);
      }}
    >
      {isOpen ? "Pokaż mniej" : "Pokaż wszystkie"}
    </button>
  );
};

// Holds the scroll on one click and renders again on another.
const Holder = () => {
  const [count, setCount] = useState(0);
  const holdScroll = useScrollAnchor(300);

  return (
    <>
      <button
        type="button"
        ref={(node) => {
          if (node) {
            node.getBoundingClientRect = () =>
              ({ top: count === 0 ? 600 : -900 }) as DOMRect;
          }
        }}
        onClick={(event) => holdScroll(event.currentTarget)}
      >
        hold
      </button>
      <button type="button" onClick={() => setCount(count + 1)}>
        render
      </button>
      <button type="button" onClick={() => holdScroll(null)}>
        nothing
      </button>
    </>
  );
};

const setScrollY = (value: number) =>
  Object.defineProperty(window, "scrollY", { value, configurable: true });

describe("useScrollAnchor()", () => {
  let scrollBy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    scrollBy = vi.fn();
    vi.stubGlobal("scrollBy", scrollBy);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    setScrollY(0);
    window.dispatchEvent(new Event("scroll"));
    document.documentElement.style.minHeight = "";
  });

  describe("when the visitor folds a list and its control would land above the window", () => {
    it("scrolls the page so that the control stays where it was", () => {
      render(<FoldedList tops={[600, -2400]} />);

      fireEvent.click(screen.getByRole("button"));

      expect(scrollBy).toHaveBeenCalledWith({
        top: -3000,
        behavior: "instant",
      });
    });
  });

  describe("when the control stays in the window", () => {
    it("does not scroll, and keeps the page as long as it is seen down to", () => {
      setScrollY(700);
      render(<FoldedList tops={[600, 400]} />);

      fireEvent.click(screen.getByRole("button"));

      expect(scrollBy).not.toHaveBeenCalled();
      expect(document.documentElement.style.minHeight).toBe(
        `${700 + window.innerHeight}px`,
      );
    });

    it("turns the browser's own scroll anchoring off while the change moves", () => {
      render(<FoldedList tops={[600, 400]} />);

      fireEvent.click(screen.getByRole("button"));

      expect(document.body.style.overflowAnchor).toBe("none");
    });
  });

  describe("given a hold that no change follows", () => {
    it("is dropped, so a later render does not scroll for it", async () => {
      render(<Holder />);

      fireEvent.click(screen.getByRole("button", { name: "hold" }));
      await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
      fireEvent.click(screen.getByRole("button", { name: "render" }));

      expect(scrollBy).not.toHaveBeenCalled();
    });
  });

  describe("given nothing to hold", () => {
    it("does nothing", () => {
      render(<Holder />);

      fireEvent.click(screen.getByRole("button", { name: "nothing" }));

      expect(scrollBy).not.toHaveBeenCalled();
      expect(document.documentElement.style.minHeight).toBe("");
    });
  });

  describe("when the last component that uses it goes away", () => {
    it("lets go of the room kept below the page", () => {
      setScrollY(700);
      const { unmount } = render(<FoldedList tops={[600, 400]} />);
      fireEvent.click(screen.getByRole("button"));

      unmount();

      expect(document.documentElement.style.minHeight).toBe("");
    });
  });

  describe("when another component that uses it stays", () => {
    it("keeps the room kept below the page", () => {
      setScrollY(700);
      render(<Holder />);
      const { unmount } = render(<FoldedList tops={[600, 400]} />);
      fireEvent.click(screen.getByRole("button", { name: "Pokaż mniej" }));

      unmount();

      expect(document.documentElement.style.minHeight).toBe(
        `${700 + window.innerHeight}px`,
      );
    });
  });
});
