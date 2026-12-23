import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RingBurst } from "./RingBurst";

describe("<RingBurst />", () => {
  describe("given something that has become complete", () => {
    it("is decoration that ends unseen", () => {
      render(<RingBurst />);

      expect(screen.getByTestId("ring-burst")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId("ring-burst")).toHaveClass("opacity-0");
    });
  });
});
