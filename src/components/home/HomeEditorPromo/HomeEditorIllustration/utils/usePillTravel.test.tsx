import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { usePillTravel } from "./usePillTravel";

const box = (left: number, top: number) => () =>
  ({ left, top, right: left, bottom: top, width: 0, height: 0 }) as DOMRect;

// The card, the pill of the pool and the slot, each at a place of its own.
const Probe = ({ isLifted }: { isLifted: boolean }) => {
  const { cardRef, fromRef, toRef, travel } = usePillTravel(isLifted);
  const place =
    (left: number, top: number) => (element: HTMLElement | null) => {
      if (element) element.getBoundingClientRect = box(left, top);
    };

  return (
    <div
      ref={(element) => {
        cardRef.current = element;
        place(100, 50)(element);
      }}
    >
      <div
        ref={(element) => {
          fromRef.current = element;
          place(124, 74)(element);
        }}
      />
      <div
        ref={(element) => {
          toRef.current = element;
          place(316, 98)(element);
        }}
      />
      <output>{travel ? JSON.stringify(travel) : "none"}</output>
    </div>
  );
};

describe("usePillTravel()", () => {
  describe("while the pill is down", () => {
    it("has measured nothing", () => {
      render(<Probe isLifted={false} />);

      expect(screen.getByRole("status")).toHaveTextContent("none");
    });
  });

  describe("when the pill is lifted", () => {
    it("measures its way from the pool to the slot, against the card", () => {
      const { rerender } = render(<Probe isLifted={false} />);

      rerender(<Probe isLifted />);

      expect(JSON.parse(screen.getByRole("status").textContent ?? "")).toEqual({
        left: 24,
        top: 24,
        x: 204,
        y: 30,
      });
    });
  });

  describe("when the pill is put down again", () => {
    it("keeps the way it measured", () => {
      const { rerender } = render(<Probe isLifted />);

      rerender(<Probe isLifted={false} />);

      expect(screen.getByRole("status")).not.toHaveTextContent("none");
    });
  });
});
