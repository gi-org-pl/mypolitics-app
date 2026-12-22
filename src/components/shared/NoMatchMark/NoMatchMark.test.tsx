import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { NoMatchMark } from "./NoMatchMark";

describe("<NoMatchMark />", () => {
  describe("when rendered", () => {
    it("renders a decorative question mark", () => {
      render(<NoMatchMark />);

      const mark = screen.getByTestId("results-header-question-mark");

      expect(mark.tagName).toBe("IMG");
      expect(mark).toHaveAttribute("alt", "");
    });

    it("renders no ring", () => {
      render(<NoMatchMark />);

      expect(
        screen.queryByTestId("results-header-ring"),
      ).not.toBeInTheDocument();
    });
  });
});
