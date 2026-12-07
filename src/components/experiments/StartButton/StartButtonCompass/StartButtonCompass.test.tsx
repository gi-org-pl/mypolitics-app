import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonCompass } from "./StartButtonCompass";

const getDisc = (container: HTMLElement) =>
  container.querySelector("[data-concept='compass']");

describe("<StartButtonCompass />", () => {
  describe("in the round button", () => {
    it("fills the button with the wedge, the two axes, the dot and the triangle on top", () => {
      const { container } = render(
        <StartButtonCompass shape="round" surface="dark" isStill={false} />,
      );
      const disc = getDisc(container);

      expect(disc).toHaveAttribute("aria-hidden", "true");
      expect(disc).toHaveClass("absolute", "inset-0", "overflow-hidden");
      expect(disc?.children).toHaveLength(5);
      expect(disc?.firstElementChild).toHaveClass(
        "-rotate-180",
        "group-hover:rotate-0",
        "group-hover:opacity-30",
      );
      expect(disc?.querySelector(".bg-mp-red")).toBeInTheDocument();
    });
  });

  describe("in the pill on a dark surface", () => {
    it("is a teal disc at the end of the white pill, with the orange dot", () => {
      const { container } = render(
        <StartButtonCompass shape="pill" surface="dark" isStill={false} />,
      );
      const disc = getDisc(container);

      expect(disc).toHaveClass("size-9", "bg-gi-primary", "text-white");
      expect(disc?.firstElementChild).toHaveClass("group-hover:opacity-45");
      expect(disc?.querySelector(".bg-mp-orange")).toBeInTheDocument();
    });
  });

  describe("when still", () => {
    it("keeps the disc with the triangle alone", () => {
      const { container } = render(
        <StartButtonCompass shape="pill" surface="light" isStill />,
      );
      const disc = getDisc(container);

      expect(disc).toHaveClass("bg-white", "text-gi-primary");
      expect(disc?.children).toHaveLength(1);
      expect(disc?.firstElementChild?.getAttribute("style")).toContain(
        "mask-image",
      );
    });
  });
});
