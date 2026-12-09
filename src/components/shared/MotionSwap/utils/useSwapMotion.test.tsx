import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { animateSwap } from "./animateSwap";
import { useSwapMotion } from "./useSwapMotion";

vi.mock("./animateSwap", () => ({ animateSwap: vi.fn() }));

// A box with the view of the current key, and the view of `leavingKey`
// leaving beside it.
const Box = ({
  viewKey,
  leavingKey,
}: {
  viewKey: string;
  leavingKey?: string;
}) => {
  const boxRef = useSwapMotion(viewKey);

  return (
    <div ref={boxRef}>
      <div data-swap-view={viewKey} data-testid="entering" />
      {leavingKey && (
        <div data-swap-view={leavingKey} inert data-testid="leaving" />
      )}
    </div>
  );
};

describe("useSwapMotion()", () => {
  afterEach(() => vi.mocked(animateSwap).mockClear());

  describe("given the first view", () => {
    it("animates nothing", () => {
      render(<Box viewKey="list" />);

      expect(animateSwap).not.toHaveBeenCalled();
    });
  });

  describe("when the key changes", () => {
    it("animates from the leaving view to the new one", () => {
      const { rerender, getByTestId } = render(<Box viewKey="list" />);

      rerender(<Box viewKey="group" leavingKey="list" />);

      expect(animateSwap).toHaveBeenCalledWith(
        getByTestId("entering"),
        getByTestId("leaving"),
      );
    });

    it("animates the new view alone when the old one is gone already", () => {
      const { rerender, getByTestId } = render(<Box viewKey="list" />);

      rerender(<Box viewKey="group" />);

      expect(animateSwap).toHaveBeenCalledWith(
        getByTestId("entering"),
        undefined,
      );
    });
  });

  describe("when the box is drawn again with the same key", () => {
    it("animates nothing", () => {
      const { rerender } = render(<Box viewKey="list" />);

      rerender(<Box viewKey="list" />);

      expect(animateSwap).not.toHaveBeenCalled();
    });
  });
});
