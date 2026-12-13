import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useFirstLinkFocus } from "./useFirstLinkFocus";

const Box = ({ isFocused }: { isFocused?: boolean }) => {
  const ref = useFirstLinkFocus<HTMLDivElement>(isFocused);

  return (
    <div ref={ref}>
      <span>Text</span>
      <a href="/a">First</a>
      <a href="/b">Second</a>
    </div>
  );
};

describe("useFirstLinkFocus()", () => {
  describe("given it is asked to", () => {
    it("puts the focus on the first link of the box", () => {
      render(<Box isFocused />);

      expect(screen.getByRole("link", { name: "First" })).toHaveFocus();
    });

    it("does not take the focus back on a later render", () => {
      const { rerender } = render(<Box isFocused />);

      screen.getByRole("link", { name: "Second" }).focus();
      rerender(<Box isFocused />);

      expect(screen.getByRole("link", { name: "Second" })).toHaveFocus();
    });
  });

  describe("given it is not asked to", () => {
    it("leaves the focus where it is", () => {
      render(<Box />);

      expect(document.body).toHaveFocus();
    });
  });
});
