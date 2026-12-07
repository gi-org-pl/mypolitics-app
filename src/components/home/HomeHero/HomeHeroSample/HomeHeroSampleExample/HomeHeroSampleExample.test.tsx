import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";

import { HomeHeroSampleExample } from "./HomeHeroSampleExample";
import type { HomeHeroSampleExampleProps } from "./HomeHeroSampleExample.types";

const ORIENTATION = {
  name: "Zielony postępowiec",
  imageUrl: "/zielony-postepowiec-m.png",
};
const NAMES = [
  "Zielony postępowiec",
  "Konserwatywna wolnościowczni",
  "Zielony postępowiec",
];

const renderExample = (props: Partial<HomeHeroSampleExampleProps> = {}) =>
  render(
    <HomeHeroSampleExample
      orientation={ORIENTATION}
      confidence={87}
      motion="none"
      names={NAMES}
      {...props}
    />,
  );

const getExample = () => screen.getByTestId("home-hero-sample-example");

describe("<HomeHeroSampleExample />", () => {
  describe("given an identity and a confidence", () => {
    it("shows the identity's symbol and name", () => {
      renderExample();

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-18",
        "md:size-22",
      );
      expect(screen.getByTestId("home-hero-sample-name")).toHaveTextContent(
        "Zielony postępowiec",
      );
    });

    it("draws the confidence as a bar and a percentage", () => {
      renderExample();

      expect(screen.getByTestId("home-hero-sample-bar")).toHaveStyle({
        width: "87%",
      });
      expect(screen.getByText("87%")).toBeInTheDocument();
    });

    it("lays out every name unseen under its own, each once, with a line for the bar", () => {
      renderExample();

      const sizers = screen.getAllByTestId("home-hero-sample-sizer");

      expect(
        sizers.map((sizer) => sizer.firstElementChild?.textContent),
      ).toEqual(["Zielony postępowiec", "Konserwatywna wolnościowczni"]);
      for (const sizer of sizers) {
        expect(sizer).toHaveClass("invisible");
        expect(sizer.children).toHaveLength(2);
      }
    });

    it("sets its name and bar in the middle of the height the names keep", () => {
      renderExample();

      expect(
        screen.getByTestId("home-hero-sample-name").parentElement,
      ).toHaveClass("self-center", "col-start-1", "row-start-1");
    });
  });

  describe("given a confidence outside 0-100", () => {
    it("keeps the bar within its track", () => {
      renderExample({ confidence: 120.4 });

      expect(screen.getByTestId("home-hero-sample-bar")).toHaveStyle({
        width: "100%",
      });
      expect(screen.getByText("100%")).toBeInTheDocument();
    });
  });

  describe("given an example drawn in place", () => {
    it("does not move", () => {
      renderExample();

      expect(getExample()).not.toHaveClass("transition-[translate,opacity]");
      expect(getExample().style.transitionDuration).toBe("");
    });
  });

  describe("given an entering example", () => {
    it("slides in from the right, fading in", () => {
      renderExample({ motion: "enter" });

      expect(getExample()).toHaveClass(
        "transition-[translate,opacity]",
        "starting:translate-x-full",
        "starting:opacity-0",
        "motion-reduce:transition-none",
      );
      expect(getExample()).toHaveStyle({
        transitionDuration: `${HOME_HERO_SAMPLE_SLIDE_MS}ms`,
      });
    });
  });

  describe("given a leaving example", () => {
    it("slides out to the left, fading out", () => {
      renderExample({ motion: "leave" });

      expect(getExample()).toHaveClass(
        "-translate-x-full",
        "opacity-0",
        "transition-[translate,opacity]",
        "motion-reduce:transition-none",
      );
    });
  });
});
