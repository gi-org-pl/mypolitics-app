import { render, screen } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useHasMoreRows } from "./useHasMoreRows";

const Rows = () => {
  const rowRef = useRef<HTMLDivElement>(null);
  const hasMoreRows = useHasMoreRows(rowRef, 1);

  return (
    <div ref={rowRef} role="group" data-more={hasMoreRows}>
      <button type="button">Rower</button>
    </div>
  );
};

const standLastAt = (top: number) =>
  vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockReturnValue(top);

describe("useHasMoreRows()", () => {
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(40);
    vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(152);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given the last thing stands within the picker", () => {
    it("has nothing more to show", () => {
      standLastAt(112);
      render(<Rows />);

      expect(screen.getByRole("group")).toHaveAttribute("data-more", "false");
    });
  });

  describe("given the last thing stands below its edge", () => {
    it("has more rows", () => {
      standLastAt(113);
      render(<Rows />);

      expect(screen.getByRole("group")).toHaveAttribute("data-more", "true");
    });
  });
});
