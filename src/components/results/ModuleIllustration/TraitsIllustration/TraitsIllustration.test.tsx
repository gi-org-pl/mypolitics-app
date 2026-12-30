import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { TraitsIllustration } from "./TraitsIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const getEarned = () =>
  screen
    .getAllByTestId("traits-illustration-pill")
    .map((pill) => pill.getAttribute("data-earned"));

describe("<TraitsIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("lights the earned traits one after the other, never the others, and stays lit", () => {
      renderWithI18n(<TraitsIllustration />);

      expect(getEarned()).toEqual(["false", "false", "false", "false"]);
      advance(1600);
      expect(getEarned()).toEqual(["true", "false", "false", "false"]);
      advance(1600);
      expect(getEarned()).toEqual(["true", "false", "true", "false"]);
      advance(10_000);
      expect(getEarned()).toEqual(["true", "false", "true", "false"]);
    });
  });

  describe("given reduced motion", () => {
    it("shows the earned traits lit", () => {
      renderWithI18n(<TraitsIllustration />);

      expect(getEarned()).toEqual(["true", "false", "true", "false"]);
    });
  });

  describe("given any step", () => {
    it("is one image named by what it shows, with no text in it", () => {
      renderWithI18n(<TraitsIllustration />);

      expect(
        screen.getByRole("img", {
          name: "Cechy: zdobyte świecą w swoim kolorze, pozostałe zostają szare.",
        }),
      ).not.toHaveTextContent(/./);
    });
  });
});
