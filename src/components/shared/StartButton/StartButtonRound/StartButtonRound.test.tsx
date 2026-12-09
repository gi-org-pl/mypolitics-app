import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonRound } from "./StartButtonRound";

describe("<StartButtonRound />", () => {
  describe("given the white 48 px disc", () => {
    it("is decoration with the triangle and its bars in the middle", () => {
      const { container } = render(
        <StartButtonRound shape="round" tone="white" isStill={false} />,
      );
      const disc = container.firstElementChild;

      expect(disc).toHaveAttribute("aria-hidden", "true");
      expect(disc).toHaveClass(
        "size-12",
        "bg-white",
        "text-gi-primary",
        "forced-colors:border-[color:LinkText]",
      );
      expect(disc?.querySelector("[data-start-bars]")).toHaveClass("h-4");
    });
  });

  describe("given the small teal disc", () => {
    it("is 40 px with the 14 px triangle", () => {
      const { container } = render(
        <StartButtonRound
          shape="round"
          tone="primary"
          size="sm"
          isStill={false}
        />,
      );
      const disc = container.firstElementChild;

      expect(disc).toHaveClass("size-10", "bg-gi-primary", "text-white");
      expect(disc?.querySelector("[data-start-bars]")).toHaveClass("h-3.5");
    });
  });

  describe("given the classes of its card", () => {
    it("adds them, and moves the card's ring with its press", () => {
      const { container } = render(
        <StartButtonRound
          shape="round"
          tone="white"
          className="group-hover:ring-5"
          isStill={false}
        />,
      );

      expect(container.firstElementChild).toHaveClass(
        "group-hover:ring-5",
        "transition-[box-shadow,scale]",
        "group-active/start:scale-96",
      );
    });
  });

  describe("when still", () => {
    it("does not sink and draws the plain triangle", () => {
      const { container } = render(
        <StartButtonRound shape="round" tone="white" isStill />,
      );
      const disc = container.firstElementChild;

      expect(disc).not.toHaveClass("group-active/start:scale-96");
      expect(disc).toHaveClass("transition-shadow");
      expect(disc?.querySelector("[data-start-bars]")).not.toBeInTheDocument();
    });
  });
});
