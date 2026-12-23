import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ThrownPoint } from "./ThrownPoint";

describe("<ThrownPoint />", () => {
  describe("given a colour", () => {
    it("is a disc in it", () => {
      const { container } = render(<ThrownPoint color="#2f9e44" />);

      expect(container.firstChild).toHaveStyle({ "--point-color": "#2f9e44" });
    });
  });

  describe("given no colour", () => {
    it("is grey", () => {
      const { container } = render(<ThrownPoint />);

      expect(container.firstChild).toHaveClass("bg-gi-dark-gray");
    });
  });
});
