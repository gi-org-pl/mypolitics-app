import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  MOTION_DURATION_MS,
  MOTION_EXIT_DURATION_MS,
} from "@/constants/motion";

import { StartButtonIcon } from "./StartButtonIcon";

const getMover = (container: HTMLElement) =>
  container.querySelector("[data-start-bars]");

const getBars = (container: HTMLElement) =>
  container.querySelectorAll("[data-start-bars] > span:first-child > span");

describe("<StartButtonIcon />", () => {
  describe("given a white disc", () => {
    it("hides three bars behind the triangle, in the axis colours of the colour logomark, grown one after another", () => {
      const { container } = render(
        <StartButtonIcon placement="disc" tone="white" isStill={false} />,
      );
      const bars = getBars(container);

      expect(getMover(container)).toHaveAttribute("aria-hidden", "true");
      expect(getMover(container)).toHaveClass(
        "h-4",
        "w-3.5",
        "pointer-fine:group-hover/start:translate-x-1.75",
        "group-has-focus-visible/start:translate-x-1.75",
        "group-active/start:translate-x-2.75",
      );
      expect(bars).toHaveLength(3);
      expect(bars[0]).toHaveClass(
        "w-1.5",
        "bg-mp-red",
        "scale-x-0",
        "pointer-fine:group-hover/start:scale-x-100",
        "group-focus-visible/start:scale-x-100",
        "group-active/start:scale-x-0",
        "pointer-fine:group-active/start:scale-x-0",
      );
      expect(bars[1]).toHaveClass(
        "w-3",
        "bg-mp-grey-blue",
        "pointer-fine:group-hover/start:delay-60",
      );
      expect(bars[2]).toHaveClass(
        "w-1.5",
        "bg-mp-purple",
        "pointer-fine:group-hover/start:delay-120",
      );
    });

    it("grows in the time of every movement and answers a press in the time of an exit", () => {
      const { container } = render(
        <StartButtonIcon placement="disc" tone="white" isStill={false} />,
      );

      expect(getMover(container)).toHaveClass(
        `duration-${MOTION_DURATION_MS}`,
        `group-active/start:duration-${MOTION_EXIT_DURATION_MS}`,
      );
      expect(getBars(container)[0]).toHaveClass(
        `duration-${MOTION_DURATION_MS}`,
        `group-active/start:duration-${MOTION_EXIT_DURATION_MS}`,
      );
    });

    it("grows the bars only for a mouse or a trackpad, never under a finger", () => {
      const { container } = render(
        <StartButtonIcon placement="disc" tone="white" isStill={false} />,
      );
      const classNames = [getMover(container), ...getBars(container)].flatMap(
        (element) => [...(element?.classList ?? [])],
      );

      expect(
        classNames.filter((name) => name.startsWith("group-hover")),
      ).toEqual([]);
    });
  });

  describe("given a teal pill", () => {
    it("takes the position colours and moves forward less", () => {
      const { container } = render(
        <StartButtonIcon placement="pill" tone="primary" isStill={false} />,
      );
      const bars = getBars(container);

      expect(getMover(container)).toHaveClass(
        "pointer-fine:group-hover/start:translate-x-1",
        "group-focus-visible/start:translate-x-1",
      );
      expect(bars[0]).toHaveClass("bg-mp-green");
      expect(bars[1]).toHaveClass("bg-mp-orange");
      expect(bars[2]).toHaveClass("bg-mp-turquoise");
    });
  });

  describe("given the small disc of a phone row", () => {
    it("draws the triangle at 14 px and shrinks the bars with it", () => {
      const { container } = render(
        <StartButtonIcon
          placement="smallDisc"
          tone="primary"
          isStill={false}
        />,
      );

      expect(getMover(container)).toHaveClass(
        "h-3.5",
        "w-3",
        "pointer-fine:group-hover/start:translate-x-1.5",
      );
      expect(
        container.querySelector("[data-start-bars] > span:first-child"),
      ).toHaveClass("scale-[0.875]", "forced-colors:hidden");
    });
  });

  describe("when still", () => {
    it("is the plain triangle, a pixel right of the middle", () => {
      const { container } = render(
        <StartButtonIcon placement="smallDisc" tone="white" isStill />,
      );

      expect(getMover(container)).not.toBeInTheDocument();
      expect(container.children).toHaveLength(1);
      expect(container.firstElementChild).toHaveClass("ml-0.5", "h-3.5", "w-3");
      expect(container.firstElementChild?.getAttribute("style")).toContain(
        "mask-image",
      );
    });
  });

  describe("given a quiz that was begun", () => {
    it("moves the continue icon with the same bars behind it", () => {
      const { container } = render(
        <StartButtonIcon
          placement="pill"
          tone="primary"
          isStill={false}
          isContinue
        />,
      );

      expect(getBars(container)).toHaveLength(3);
      expect(
        container
          .querySelector("[data-start-bars] > span:last-child")
          ?.getAttribute("style"),
      ).toContain("forward");
    });

    it("is the plain continue icon when still", () => {
      const { container } = render(
        <StartButtonIcon placement="pill" tone="primary" isStill isContinue />,
      );

      expect(getMover(container)).not.toBeInTheDocument();
      expect(container.firstElementChild?.getAttribute("style")).toContain(
        "forward",
      );
    });
  });
});
