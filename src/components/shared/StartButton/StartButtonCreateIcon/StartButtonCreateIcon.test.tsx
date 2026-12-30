import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonCreateIcon } from "./StartButtonCreateIcon";
import { PLUS_PATH } from "./StartButtonCreateIcon.constants";

const getFills = (container: HTMLElement) =>
  container.querySelectorAll("[data-start-fill]");

const getPlus = (container: HTMLElement) =>
  container.querySelector(`path[d="${PLUS_PATH}"]`);

describe("<StartButtonCreateIcon />", () => {
  describe("given a white button", () => {
    it("fills its bars one after another in the colours that stand out on white", () => {
      const { container } = render(
        <StartButtonCreateIcon tone="white" isStill={false} />,
      );
      const fills = getFills(container);

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(fills).toHaveLength(4);
      expect(fills[0]).toHaveClass("text-mp-red", "scale-x-0");
      expect(fills[1]).toHaveClass(
        "text-mp-grey-blue",
        "pointer-fine:group-hover/start:delay-60",
        "group-focus-visible/start:scale-x-100",
      );
    });

    it("turns the plus for a mouse and the keyboard, never under a finger", () => {
      const { container } = render(
        <StartButtonCreateIcon tone="white" isStill={false} />,
      );
      const names = [...container.querySelectorAll("path")].flatMap((path) => [
        ...path.classList,
      ]);

      expect(getPlus(container)).toHaveClass(
        "pointer-fine:group-hover/start:rotate-90",
        "group-focus-visible/start:rotate-90",
      );
      expect(names.filter((name) => name.startsWith("group-hover"))).toEqual(
        [],
      );
    });
  });

  describe("given a teal button", () => {
    it("takes the colours that stand out on teal", () => {
      const { container } = render(
        <StartButtonCreateIcon tone="primary" isStill={false} />,
      );

      expect(getFills(container)[0]).toHaveClass("text-mp-green");
      expect(getFills(container)[1]).toHaveClass("text-mp-orange");
    });
  });

  describe("when still", () => {
    it("is the plain sign with its plus", () => {
      const { container } = render(
        <StartButtonCreateIcon tone="white" isStill />,
      );

      expect(getFills(container)).toHaveLength(0);
      expect(container.querySelectorAll("path")).toHaveLength(5);
      expect(getPlus(container)).not.toHaveAttribute("class");
    });
  });
});
