import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TraitsIllustrationPill } from "./TraitsIllustrationPill";

const PILL = { id: "first", color: "#945ba4", width: "w-14", isEarned: true };

const getPill = () => screen.getByTestId("traits-illustration-pill");

describe("<TraitsIllustrationPill />", () => {
  describe("given an earned trait", () => {
    it("is drawn in its colour", () => {
      render(<TraitsIllustrationPill pill={PILL} isEarned />);

      expect(getPill()).toHaveClass("bg-(--trait-color)");
      expect(getPill().style.getPropertyValue("--trait-color")).toBe("#945ba4");
    });
  });

  describe("given a trait that is not earned", () => {
    it("is grey", () => {
      render(<TraitsIllustrationPill pill={PILL} isEarned={false} />);

      expect(getPill()).toHaveClass("bg-gi-dark-ash");
      expect(getPill()).not.toHaveClass("bg-(--trait-color)");
    });
  });

  describe("given any trait", () => {
    it("has the shape of a trait pill, a line in place of the name, and changes colour smoothly", () => {
      render(<TraitsIllustrationPill pill={PILL} isEarned />);

      expect(getPill()).toHaveClass(
        "h-8",
        "rounded-lg",
        "transition-colors",
        "motion-reduce:transition-none",
      );
      expect(getPill().firstElementChild).toHaveClass("w-14", "rounded-full");
      expect(getPill()).toHaveTextContent("");
    });
  });
});
