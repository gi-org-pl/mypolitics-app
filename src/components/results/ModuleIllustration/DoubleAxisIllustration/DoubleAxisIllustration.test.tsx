import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { DoubleAxisIllustration } from "./DoubleAxisIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const getSlider = () =>
  screen.getByRole("slider", { name: "Przesuń wynik między biegunami" });

const getShares = () => [
  screen.getByTestId("universal-axis-fill-start").style.width,
  screen.getByTestId("universal-axis-fill-end").style.width,
];

describe("<DoubleAxisIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("moves the split between the poles by itself", () => {
      renderWithI18n(<DoubleAxisIllustration />);

      expect(getShares()).toEqual(["70%", "30%"]);
      advance(1600);
      expect(getShares()).toEqual(["30%", "70%"]);
      expect(getSlider()).toHaveValue("30");
    });

    describe("when the slider is moved", () => {
      it("splits the bar where it is put, and stops moving by itself", () => {
        renderWithI18n(<DoubleAxisIllustration />);

        fireEvent.change(getSlider(), { target: { value: "15" } });
        advance(5000);

        expect(getShares()).toEqual(["15%", "85%"]);
        expect(getSlider()).toHaveValue("15");
      });
    });
  });

  describe("given reduced motion", () => {
    it("stands at the last split until the slider is moved", () => {
      renderWithI18n(<DoubleAxisIllustration />);

      expect(getShares()).toEqual(["50%", "50%"]);
    });
  });

  describe("given any state", () => {
    it("is a group named by what it shows, with the bar hidden from assistive technology", () => {
      renderWithI18n(<DoubleAxisIllustration />);

      const group = screen.getByRole("group", {
        name: "Pasek dzieli się między dwa bieguny osi: im bliżej Ci do jednego, tym większa jego część.",
      });

      expect(group).toContainElement(getSlider());
      expect(
        screen.getByTestId("universal-axis-track").closest("[aria-hidden]"),
      ).toHaveAttribute("aria-hidden", "true");
    });

    it("offers a slider from 0 to 100 that the keyboard reaches, with a pointer cursor", () => {
      renderWithI18n(<DoubleAxisIllustration />);

      expect(getSlider()).toHaveAttribute("min", "0");
      expect(getSlider()).toHaveAttribute("max", "100");
      expect(getSlider()).toHaveClass("cursor-pointer");
      expect(getSlider()).not.toHaveAttribute("tabindex", "-1");
    });
  });
});
