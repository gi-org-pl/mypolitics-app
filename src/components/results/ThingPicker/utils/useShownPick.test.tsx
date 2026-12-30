import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useShownPick } from "./useShownPick";

const Row = ({ picked }: { picked: string }) => {
  const rowRef = useShownPick(picked);

  return (
    <div role="dialog">
      <div ref={rowRef} role="group">
        {["bike", "car"].map((id) => (
          <button key={id} type="button" aria-pressed={id === picked}>
            {id}
          </button>
        ))}
      </div>
    </div>
  );
};

describe("useShownPick()", () => {
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "offsetLeft", "get").mockReturnValue(500);
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    vi.spyOn(Element.prototype, "clientWidth", "get").mockReturnValue(300);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("when another thing is picked", () => {
    it("moves it to the middle of the row, and the sheet to its top", () => {
      const { rerender } = render(<Row picked="bike" />);
      const row = screen.getByRole("group");
      const sheet = screen.getByRole("dialog");

      expect(row.scrollLeft).toBe(400);

      row.scrollLeft = 0;
      sheet.scrollTop = 200;
      rerender(<Row picked="car" />);

      expect(row.scrollLeft).toBe(400);
      expect(sheet.scrollTop).toBe(0);
    });
  });

  describe("given rows that scroll", () => {
    const standPickAt = (top: number) =>
      vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockReturnValue(top);

    beforeEach(() => {
      vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(
        40,
      );
      vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(152);
    });

    it("brings a thing below their edge over the faded part", () => {
      standPickAt(160);
      render(<Row picked="car" />);

      expect(screen.getByRole("group").scrollTop).toBe(160 + 40 + 28 - 152);
    });

    it("brings a thing above their edge back", () => {
      standPickAt(4);
      const { rerender } = render(<Row picked="bike" />);
      const row = screen.getByRole("group");

      row.scrollTop = 60;
      rerender(<Row picked="car" />);

      expect(row.scrollTop).toBe(0);
    });

    it("leaves them where they are when it is in sight", () => {
      standPickAt(54);
      const { rerender } = render(<Row picked="bike" />);
      const row = screen.getByRole("group");

      row.scrollTop = 10;
      rerender(<Row picked="car" />);

      expect(row.scrollTop).toBe(10);
    });
  });

  describe("given nothing of the row is picked", () => {
    it("leaves it where it is", () => {
      render(<Row picked="train" />);

      expect(screen.getByRole("group").scrollLeft).toBe(0);
    });
  });
});
