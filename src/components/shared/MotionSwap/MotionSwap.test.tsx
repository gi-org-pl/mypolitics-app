import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MotionSwap } from "./MotionSwap";

const renderSwap = (viewKey: string, text: string) =>
  render(
    <MotionSwap viewKey={viewKey}>
      <p>{text}</p>
    </MotionSwap>,
  );

describe("<MotionSwap />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
    HTMLElement.prototype.animate = vi.fn() as never;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(HTMLElement.prototype, "animate");
  });

  describe("given a view", () => {
    it("draws it, live and in the flow", () => {
      renderSwap("list", "Lista");

      const view = screen.getByText("Lista").parentElement;

      expect(view).toHaveAttribute("data-swap-view", "list");
      expect(view).not.toHaveAttribute("inert");
      expect(view?.className).toBe("");
    });
  });

  describe("when the key changes", () => {
    it("keeps the old view out of the flow and out of reach while it fades out, then removes it", () => {
      const { rerender } = renderSwap("list", "Lista");

      rerender(
        <MotionSwap viewKey="group">
          <p>Grupa</p>
        </MotionSwap>,
      );

      const leaving = screen.getByText("Lista").parentElement;

      expect(leaving).toHaveAttribute("inert");
      expect(leaving).toHaveClass("absolute", "inset-x-0", "top-0");
      expect(screen.getByText("Grupa").parentElement).not.toHaveAttribute(
        "inert",
      );

      act(() => vi.advanceTimersByTime(150));

      expect(screen.queryByText("Lista")).not.toBeInTheDocument();
    });
  });

  describe("when the key comes back while its view is still leaving", () => {
    it("draws that view anew, once", () => {
      const { rerender } = renderSwap("list", "Lista");

      rerender(
        <MotionSwap viewKey="group">
          <p>Grupa</p>
        </MotionSwap>,
      );
      rerender(
        <MotionSwap viewKey="list">
          <p>Lista</p>
        </MotionSwap>,
      );

      expect(screen.getAllByText("Lista")).toHaveLength(1);
      expect(screen.getByText("Lista").parentElement).not.toHaveAttribute(
        "inert",
      );
    });

    it("draws it as a new element, not the one that was fading out", () => {
      const { rerender } = renderSwap("list", "Lista");
      const first = screen.getByText("Lista").parentElement;

      rerender(
        <MotionSwap viewKey="group">
          <p>Grupa</p>
        </MotionSwap>,
      );
      rerender(
        <MotionSwap viewKey="list">
          <p>Lista</p>
        </MotionSwap>,
      );

      expect(screen.getByText("Lista").parentElement).not.toBe(first);
    });
  });

  describe("given reduced motion", () => {
    it("replaces the view at once", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );

      const { rerender } = renderSwap("list", "Lista");

      rerender(
        <MotionSwap viewKey="group">
          <p>Grupa</p>
        </MotionSwap>,
      );

      expect(screen.queryByText("Lista")).not.toBeInTheDocument();
      expect(screen.getByText("Grupa")).toBeInTheDocument();
    });
  });

  describe("given an empty view - a part that is hidden", () => {
    it("draws nothing in it", () => {
      render(<MotionSwap viewKey="closed" />);

      expect(
        document.querySelector('[data-swap-view="closed"]'),
      ).toBeEmptyDOMElement();
    });
  });
});
