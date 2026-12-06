import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardRowFact } from "./QuizCardRowFact";

describe("<QuizCardRowFact />", () => {
  describe("given a fact", () => {
    it("shows the icon and the short label, and reads the full one", () => {
      render(
        <ul>
          <QuizCardRowFact
            fact={{
              key: "time",
              icon: "/clock.svg",
              label: "15 min",
              accessibleLabel: "ok. 15 min",
            }}
          />
        </ul>,
      );

      const [icon] = screen.getByRole("listitem").querySelectorAll("span");

      expect(icon).toHaveStyle({ maskImage: 'url("/clock.svg")' });
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("15 min")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("ok. 15 min")).toHaveClass("sr-only");
    });
  });
});
