import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonProgress } from "./StartButtonProgress";

describe("<StartButtonProgress />", () => {
  describe("in the round button", () => {
    it("draws the ring and the triangle that steps forward", () => {
      const { container } = render(
        <StartButtonProgress shape="round" surface="light" isStill={false} />,
      );

      expect(container.querySelector("svg")).toBeInTheDocument();
      expect(container.lastElementChild).toHaveClass(
        "group-hover:translate-x-0.5",
      );
    });
  });

  describe("in the pill", () => {
    it("draws the bar under the word instead of the ring", () => {
      const { container } = render(
        <StartButtonProgress shape="pill" surface="dark" isStill={false} />,
      );

      expect(container.querySelector("svg")).not.toBeInTheDocument();
      expect(container.firstElementChild?.children).toHaveLength(6);
    });
  });

  describe("when still", () => {
    it("is the plain triangle", () => {
      const { container } = render(
        <StartButtonProgress shape="round" surface="light" isStill />,
      );

      expect(container.children).toHaveLength(1);
      expect(container.firstElementChild).not.toHaveClass(
        "group-hover:translate-x-0.5",
      );
    });
  });
});
