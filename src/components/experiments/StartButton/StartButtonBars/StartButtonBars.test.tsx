import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonBars } from "./StartButtonBars";

const getBars = (container: HTMLElement) =>
  container.querySelectorAll("[data-concept='bars'] > span:first-child > span");

describe("<StartButtonBars />", () => {
  describe("on the white round button of a dark surface", () => {
    it("hides three bars behind the triangle, in the axis colours of the colour logomark, grown one after another", () => {
      const { container } = render(
        <StartButtonBars shape="round" surface="dark" isStill={false} />,
      );
      const bars = getBars(container);

      expect(container.firstElementChild).toHaveClass(
        "group-hover:translate-x-1.75",
      );
      expect(bars).toHaveLength(3);
      expect(bars[0]).toHaveClass(
        "w-1.5",
        "bg-mp-red",
        "scale-x-0",
        "group-hover:scale-x-100",
        "group-active:scale-x-0",
      );
      expect(bars[1]).toHaveClass(
        "w-3",
        "bg-mp-grey-blue",
        "group-hover:delay-60",
      );
      expect(bars[2]).toHaveClass("bg-mp-purple", "group-hover:delay-120");
    });
  });

  describe("on the teal pill of a light surface", () => {
    it("takes the position colours and moves forward less", () => {
      const { container } = render(
        <StartButtonBars shape="pill" surface="light" isStill={false} />,
      );
      const bars = getBars(container);

      expect(container.firstElementChild).toHaveClass(
        "group-hover:translate-x-1",
      );
      expect(bars[0]).toHaveClass("bg-mp-green");
      expect(bars[1]).toHaveClass("bg-mp-orange");
      expect(bars[2]).toHaveClass("bg-mp-turquoise");
    });
  });

  describe("when still", () => {
    it("is the plain triangle", () => {
      const { container } = render(
        <StartButtonBars shape="round" surface="dark" isStill />,
      );

      expect(
        container.querySelector("[data-concept='bars']"),
      ).not.toBeInTheDocument();
      expect(container.firstElementChild).toHaveClass("ml-0.5");
      expect(container.firstElementChild?.getAttribute("style")).toContain(
        "mask-image",
      );
    });
  });
});
