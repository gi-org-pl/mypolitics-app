import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useEntryFocus } from "./useEntryFocus";

// The summary and, while it is open, the entry with its field.
const Place = ({
  isEntryOpen,
  friendCount = 1,
}: {
  isEntryOpen: boolean;
  friendCount?: number;
}) => {
  const { summaryRef, entryRef } = useEntryFocus(isEntryOpen, friendCount);

  return (
    <>
      <div ref={summaryRef} tabIndex={-1} data-testid="summary" />
      {isEntryOpen && (
        <section ref={entryRef} tabIndex={-1}>
          <input aria-label="Pole" />
        </section>
      )}
    </>
  );
};

describe("useEntryFocus()", () => {
  describe("when the tab is first drawn", () => {
    it("moves nothing", () => {
      render(<Place isEntryOpen={false} />);

      expect(document.body).toHaveFocus();
    });
  });

  describe("when the entry opens", () => {
    it("puts the focus in its field", () => {
      const { rerender } = render(<Place isEntryOpen={false} />);

      rerender(<Place isEntryOpen />);

      expect(screen.getByRole("textbox", { name: "Pole" })).toHaveFocus();
    });
  });

  describe("when the entry closes", () => {
    it("puts the focus back on the summary", () => {
      const { rerender } = render(<Place isEntryOpen={false} />);

      rerender(<Place isEntryOpen />);
      rerender(<Place isEntryOpen={false} />);

      expect(screen.getByTestId("summary")).toHaveFocus();
    });
  });

  describe("when a friend is removed from a group", () => {
    it("puts the focus on the summary, also while the entry is open", () => {
      const { rerender } = render(<Place isEntryOpen friendCount={3} />);

      rerender(<Place isEntryOpen friendCount={2} />);

      expect(screen.getByTestId("summary")).toHaveFocus();
    });
  });

  describe("when a friend is added, or the comparison with friends ends", () => {
    it("moves nothing", () => {
      const { rerender } = render(
        <Place isEntryOpen={false} friendCount={1} />,
      );

      rerender(<Place isEntryOpen={false} friendCount={2} />);
      rerender(<Place isEntryOpen={false} friendCount={0} />);

      expect(document.body).toHaveFocus();
    });
  });
});
