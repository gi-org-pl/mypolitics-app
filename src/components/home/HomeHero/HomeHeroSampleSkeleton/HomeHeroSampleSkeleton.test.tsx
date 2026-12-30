import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  SAMPLE_CARD_CLASS_NAME,
  SAMPLE_IDENTITY_NAME,
} from "../HomeHero.constants";
import { HomeHeroSampleSkeleton } from "./HomeHeroSampleSkeleton";

describe("<HomeHeroSampleSkeleton />", () => {
  describe("while the identities are on their way", () => {
    it("is the card of the example, hidden from assistive technology", () => {
      render(<HomeHeroSampleSkeleton />);

      const card = screen.getByTestId("home-hero-sample-skeleton");

      expect(card).toHaveClass(SAMPLE_CARD_CLASS_NAME);
      expect(card).toHaveAttribute("aria-hidden", "true");
    });

    it("lays the name of the first example out unseen, so the card is as tall", () => {
      render(<HomeHeroSampleSkeleton />);

      expect(screen.getByText(SAMPLE_IDENTITY_NAME)).toHaveClass("invisible");
    });
  });
});
