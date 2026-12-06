import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizFactChip } from "./QuizFactChip";

describe("<QuizFactChip />", () => {
  describe("given a label", () => {
    it("shows it with its icon, hidden from assistive technology", () => {
      render(
        <ul>
          <QuizFactChip icon="/clock.svg" label="ok. 15 min" />
        </ul>,
      );

      const chip = screen.getByRole("listitem");
      const icon = chip.querySelector("span");

      expect(chip).toHaveTextContent("ok. 15 min");
      expect(icon).toHaveStyle({ maskImage: 'url("/clock.svg")' });
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("given no tone", () => {
    it("is white, for a dark picture", () => {
      render(
        <ul>
          <QuizFactChip icon="/clock.svg" label="15 min" />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveClass(
        "text-white",
        "border-white/25",
      );
    });
  });

  describe("given the light tone", () => {
    it("is in the brand's colour, for a light surface", () => {
      render(
        <ul>
          <QuizFactChip icon="/clock.svg" label="15 min" tone="light" />
        </ul>,
      );

      const chip = screen.getByRole("listitem");

      expect(chip).toHaveClass("text-gi-primary", "border-gi-primary/10");
      expect(chip).not.toHaveClass("text-white");
    });
  });

  describe("given a short label with a longer one for assistive technology", () => {
    it("shows the short one and reads the longer one", () => {
      render(
        <ul>
          <QuizFactChip
            icon="/question.svg"
            label="102"
            accessibleLabel="102 pytania"
          />
        </ul>,
      );

      expect(screen.getByText("102")).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("102 pytania")).toHaveClass("sr-only");
    });
  });
});
