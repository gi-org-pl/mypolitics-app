import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizFinderIllustration } from "./QuizFinderIllustration";

describe("<QuizFinderIllustration />", () => {
  describe("given the pictures of the answers", () => {
    it("draws each of them, in order, for the eye only", () => {
      const { container } = render(
        <QuizFinderIllustration
          icons={[
            { kind: "set", id: "fa-scroll", color: "#F89D37" },
            { kind: "set", id: "fa-earth-europe", color: "#27B899" },
            { kind: "clock", minutes: 10, color: "#0092B8" },
          ]}
        />,
      );

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(2);
      expect(container.querySelectorAll("svg")).toHaveLength(1);
    });

    it("moves them closer together in a narrow row, each at its full size", () => {
      const { container } = render(
        <QuizFinderIllustration
          icons={[
            { kind: "set", id: "fa-scroll", color: "#F89D37" },
            { kind: "clock", minutes: 10, color: "#0092B8" },
          ]}
        />,
      );
      const row = container.firstElementChild;

      expect(row).toHaveClass("min-w-0");
      expect(row).not.toHaveClass("shrink-0");
      for (const place of row?.children ?? []) {
        expect(place).toHaveClass("min-w-0", "last:shrink-0");
        expect(place.firstElementChild).toHaveClass("size-9", "md:size-12");
      }
    });
  });
});
