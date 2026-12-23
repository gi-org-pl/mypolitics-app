import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useShowAll } from "./useShowAll";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

// A list cut to the first four, and the control that shows the rest.
const List = () => {
  const { isOpen, listRef, showAll } = useShowAll();

  return (
    <>
      <ul ref={listRef}>
        {(isOpen ? LETTERS : LETTERS.slice(0, 4)).map((letter) => (
          <li key={letter}>
            <button type="button">{letter}</button>
          </li>
        ))}
      </ul>
      {!isOpen && (
        <button type="button" onClick={showAll}>
          all
        </button>
      )}
    </>
  );
};

describe("useShowAll()", () => {
  describe("when the list is first drawn", () => {
    it("is cut, and moves no focus", () => {
      render(<List />);

      expect(screen.getAllByRole("listitem")).toHaveLength(4);
      expect(document.body).toHaveFocus();
    });
  });

  describe("when the whole list is asked for", () => {
    it("puts the focus on the first one that was not shown", () => {
      render(<List />);
      fireEvent.click(screen.getByRole("button", { name: "all" }));

      expect(screen.getByRole("button", { name: "E" })).toHaveFocus();
    });
  });
});
