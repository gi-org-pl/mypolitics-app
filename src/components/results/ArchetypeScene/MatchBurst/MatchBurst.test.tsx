import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MatchBurst } from "./MatchBurst";

describe("<MatchBurst />", () => {
  describe("given a match", () => {
    it("is decoration that ends unseen", () => {
      render(<MatchBurst />);

      expect(screen.getByTestId("match-burst")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId("match-burst")).toHaveClass("opacity-0");
    });
  });
});
