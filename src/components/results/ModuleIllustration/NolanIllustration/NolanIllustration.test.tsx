import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { NolanIllustration } from "./NolanIllustration";

const allowMotion = () => stubReducedMotion(false);

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const getQuadrant = (name: string) => screen.getByRole("button", { name });

const getDot = () => screen.getByTestId("nolan-chart-dot");

const getDotPlace = () => [
  getDot().style.getPropertyValue("--nolan-x"),
  getDot().style.getPropertyValue("--nolan-y"),
];

describe("<NolanIllustration />", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given motion is allowed", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      allowMotion();
    });

    it("moves the dot from quadrant to quadrant by itself", () => {
      renderWithI18n(<NolanIllustration />);

      expect(getQuadrant("Lewa górna ćwiartka")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      advance(1600);
      expect(getQuadrant("Prawa górna ćwiartka")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });

    describe("when a quadrant is pressed", () => {
      it("sends the dot there, and stops moving it by itself", () => {
        renderWithI18n(<NolanIllustration />);

        fireEvent.click(getQuadrant("Prawa dolna ćwiartka"));
        advance(5000);

        expect(getQuadrant("Prawa dolna ćwiartka")).toHaveAttribute(
          "aria-pressed",
          "true",
        );
        expect(getDotPlace()).toEqual(["75%", "75%"]);
      });
    });
  });

  describe("given reduced motion", () => {
    it("shows the dot in the last quadrant", () => {
      renderWithI18n(<NolanIllustration />);

      expect(getQuadrant("Prawa dolna ćwiartka")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });

    it("still sends the dot where it is asked", () => {
      renderWithI18n(<NolanIllustration />);

      fireEvent.click(getQuadrant("Lewa górna ćwiartka"));

      expect(getDotPlace()).toEqual(["25%", "25%"]);
    });
  });

  describe("given any state", () => {
    it("is a group named by what it shows, with four quadrants to press and the map hidden from assistive technology", () => {
      renderWithI18n(<NolanIllustration />);

      const group = screen.getByRole("group", {
        name: "Kompas: kropka pokazuje miejsce wyniku na dwóch osiach, a ćwiartka, w której stoi, je nazywa.",
      });

      expect(screen.getAllByRole("button")).toHaveLength(4);
      expect(group).toContainElement(getQuadrant("Lewa dolna ćwiartka"));
      expect(
        screen.getByTestId("nolan-chart-map").parentElement,
      ).toHaveAttribute("aria-hidden", "true");
    });
  });
});
