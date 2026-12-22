import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLandingBandFacts } from "./QuizLandingBandFacts";

describe("<QuizLandingBandFacts />", () => {
  describe("given facts", () => {
    it("lists each fact with its icon, in order", () => {
      render(
        <QuizLandingBandFacts
          facts={[
            { key: "questions", icon: "/q.svg", label: "102 pytania" },
            { key: "time", icon: "/c.svg", label: "ok. 15 min" },
          ]}
        />,
      );

      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(["102 pytania", "ok. 15 min"]);
      expect(
        screen.getAllByRole("listitem")[1].querySelector("span")?.style
          .maskImage,
      ).toBe('url("/c.svg")');
    });
  });

  describe("given no facts", () => {
    it("renders nothing", () => {
      const { container } = render(<QuizLandingBandFacts facts={[]} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
