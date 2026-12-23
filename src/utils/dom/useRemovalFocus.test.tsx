import { act, fireEvent, render, screen } from "@testing-library/react";
import { useRef, useState } from "react";
import { describe, expect, it } from "vitest";

import { useRemovalFocus } from "./useRemovalFocus";

// A list whose items are removed by `remove`, not at once by the button, so
// that a test decides when an item asked to go is really gone.
const List = ({ initialIds }: { initialIds: string[] }) => {
  const [ids, setIds] = useState(initialIds);
  const listRef = useRef<HTMLUListElement>(null);
  const removal = useRemovalFocus(ids, (id) =>
    id === undefined
      ? listRef.current
      : listRef.current?.querySelector<HTMLElement>(`#${id}`),
  );

  return (
    <>
      <ul ref={listRef} aria-label="List">
        {ids.map((id) => (
          <li key={id} id={id}>
            <button type="button" onClick={() => removal.expect(id)}>
              {`Remove ${id}`}
            </button>
            <button
              type="button"
              onClick={() => setIds(ids.filter((each) => each !== id))}
            >
              {`Drop ${id}`}
            </button>
          </li>
        ))}
      </ul>
      <button type="button">Elsewhere</button>
      <div role="dialog" aria-label="Fading out">
        <button type="button" onClick={() => removal.expect(ids[0])}>
          Confirm
        </button>
      </div>
    </>
  );
};

const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const focusOn = (name: string) =>
  act(() => screen.getByRole("button", { name }).focus());

const item = (id: string) => document.getElementById(id);

const remove = (id: string) => {
  focusOn(`Drop ${id}`);
  press(`Remove ${id}`);
  press(`Drop ${id}`);
};

describe("useRemovalFocus()", () => {
  describe("when an item is removed", () => {
    it("moves the focus to the item after it", () => {
      render(<List initialIds={["a", "b", "c"]} />);

      remove("b");

      expect(item("c")).toHaveFocus();
      expect(item("c")).toHaveAttribute("tabindex", "-1");
    });

    it("moves the focus to the one before it when it was the last", () => {
      render(<List initialIds={["a", "b", "c"]} />);

      remove("c");

      expect(item("b")).toHaveFocus();
    });

    it("moves the focus to the place without an id when none is left", () => {
      render(<List initialIds={["a"]} />);

      remove("a");

      expect(screen.getByRole("list")).toHaveFocus();
    });
  });

  describe("while the item is still there", () => {
    it("leaves the focus alone", () => {
      render(<List initialIds={["a", "b"]} />);

      press("Remove a");

      expect(document.body).toHaveFocus();
    });
  });

  describe("when the focus is already somewhere else", () => {
    it("stays there", () => {
      render(<List initialIds={["a", "b"]} />);

      press("Remove a");
      focusOn("Elsewhere");
      press("Drop a");

      expect(screen.getByRole("button", { name: "Elsewhere" })).toHaveFocus();
    });
  });

  describe("when the focus is still in the dialog that confirmed it", () => {
    it("moves the focus out of the dialog", () => {
      render(<List initialIds={["a", "b"]} />);

      focusOn("Confirm");
      press("Confirm");
      press("Drop a");

      expect(item("b")).toHaveFocus();
    });
  });

  describe("when an item goes that was not expected to", () => {
    it("leaves the focus alone", () => {
      render(<List initialIds={["a", "b"]} />);

      press("Drop a");

      expect(document.body).toHaveFocus();
    });
  });
});
