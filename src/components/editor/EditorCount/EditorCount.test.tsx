import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EditorCount } from "./EditorCount";

describe("<EditorCount />", () => {
  describe("given a count", () => {
    it("shows the number", () => {
      render(<EditorCount count={3} />);

      expect(screen.getByText("3")).not.toHaveAttribute("aria-hidden");
    });
  });

  describe("given a description", () => {
    it("is read as the description instead of the bare number", () => {
      render(<EditorCount count={3} description="3 do uzupełnienia" />);

      expect(screen.getByText("3")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("3 do uzupełnienia")).toHaveClass("sr-only");
    });
  });
});
