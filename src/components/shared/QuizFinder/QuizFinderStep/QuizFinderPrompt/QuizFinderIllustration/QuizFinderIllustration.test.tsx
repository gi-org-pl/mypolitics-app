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
  });
});
