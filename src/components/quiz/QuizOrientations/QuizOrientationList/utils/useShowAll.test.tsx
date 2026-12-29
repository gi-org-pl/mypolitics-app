import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useShowAll } from "./useShowAll";

// A list whose first and last items have a control.
const List = () => {
  const { isOpen, listRef, showAll } = useShowAll(2);

  return (
    <>
      <ul ref={listRef} tabIndex={-1}>
        <li>
          <button type="button">first</button>
        </li>
        <li>second</li>
        {isOpen && (
          <>
            <li>third</li>
            <li>
              <button type="button">fourth</button>
            </li>
          </>
        )}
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
  it("leaves the focus alone until all are asked for", () => {
    render(<List />);

    expect(screen.queryByText("third")).not.toBeInTheDocument();
    expect(document.body).toHaveFocus();
  });

  it("moves the focus to the first control among the items that appear", () => {
    render(<List />);

    fireEvent.click(screen.getByRole("button", { name: "all" }));

    expect(screen.getByRole("button", { name: "fourth" })).toHaveFocus();
  });
});
