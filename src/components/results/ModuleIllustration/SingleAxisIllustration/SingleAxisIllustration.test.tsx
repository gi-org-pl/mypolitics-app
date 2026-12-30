import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { SingleAxisIllustration } from "./SingleAxisIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const getFill = () => screen.getByTestId("universal-axis-fill-start");

describe("<SingleAxisIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("fills the bar to one score, then to the next", () => {
      renderWithI18n(<SingleAxisIllustration />);

      expect(getFill()).toHaveStyle({ width: "25%" });
      advance(1600);
      expect(getFill()).toHaveStyle({ width: "60%" });
      advance(1600);
      expect(getFill()).toHaveStyle({ width: "85%" });
    });
  });

  describe("given reduced motion", () => {
    it("shows the last score and stays there", () => {
      renderWithI18n(<SingleAxisIllustration />);

      expect(getFill()).toHaveStyle({ width: "85%" });
    });
  });

  describe("given any step", () => {
    it("is one image with no number and no name in it", () => {
      renderWithI18n(<SingleAxisIllustration />);

      expect(
        screen.getByRole("img", {
          name: "Pasek wypełnia się do Twojego wyniku na osi.",
        }),
      ).not.toHaveTextContent(/./);
    });
  });
});
