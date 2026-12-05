import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLandingBandFact } from "./QuizLandingBandFact";

describe("<QuizLandingBandFact />", () => {
  describe("given a fact", () => {
    it("shows its label with its icon, hidden from assistive technology", () => {
      render(
        <ul>
          <QuizLandingBandFact
            fact={{ key: "time", icon: "/clock.svg", label: "ok. 15 min" }}
          />
        </ul>,
      );

      const chip = screen.getByRole("listitem");
      const icon = chip.querySelector("span");

      expect(chip).toHaveTextContent("ok. 15 min");
      expect(icon).toHaveStyle({ maskImage: 'url("/clock.svg")' });
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });
  });
});
