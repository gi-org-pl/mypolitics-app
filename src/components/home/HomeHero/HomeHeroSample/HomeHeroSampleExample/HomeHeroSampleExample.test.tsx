import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";

import { HomeHeroSampleExample } from "./HomeHeroSampleExample";
import type { HomeHeroSampleExampleProps } from "./HomeHeroSampleExample.types";

const ORIENTATION = {
  name: "Zielony postępowiec",
  imageUrl: "/zielony-postepowiec-m.png",
};

const renderExample = (props: Partial<HomeHeroSampleExampleProps> = {}) =>
  render(
    <HomeHeroSampleExample
      orientation={ORIENTATION}
      confidence={87}
      motion="none"
      {...props}
    />,
  );

const getExample = () => screen.getByTestId("home-hero-sample-example");

describe("<HomeHeroSampleExample />", () => {
  describe("given an identity and a confidence", () => {
    it("puts the symbol over the name where the card is narrower than the room a long word needs beside it, whatever the viewport", () => {
      renderExample();

      expect(getExample()).toHaveClass(
        "items-center",
        "@max-[17.5rem]:flex-col",
        "@max-[17.5rem]:items-start",
      );
      expect(screen.getByTestId("home-hero-sample-name")).toHaveClass(
        "text-xl",
      );
    });

    it("shows the identity's symbol and name", () => {
      renderExample();

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-18",
        "@max-[17.5rem]:size-14",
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

    it("shortens the bar in a narrow card, so that the percentage fits", () => {
      renderExample();

      const track = screen.getByTestId("home-hero-sample-bar").parentElement;

      expect(track).toHaveClass("w-30", "min-w-0");
      expect(track).not.toHaveClass("shrink-0");
    });

    it("lies over the example it replaces, in the middle of the card's height", () => {
      renderExample();

      expect(getExample()).toHaveClass(
        "col-start-1",
        "row-start-1",
        "items-center",
      );
    });
  });

  describe("given an identity with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      renderExample({
        orientation: {
          ...ORIENTATION,
          avatar: { kind: "emoji", emoji: "🗽" },
        },
      });

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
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
