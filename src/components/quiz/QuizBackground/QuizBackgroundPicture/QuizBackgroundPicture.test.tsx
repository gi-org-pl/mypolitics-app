import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";

import { QuizBackgroundPicture } from "./QuizBackgroundPicture";
import type {
  QuizBackgroundFade,
  QuizBackgroundPlacement,
} from "./QuizBackgroundPicture.types";

const COLORS = ["#945BA4", "#4EB96F"];
const FRAME = { width: 375, height: 380 };

const renderPicture = (
  placement: QuizBackgroundPlacement,
  fade?: QuizBackgroundFade,
) =>
  render(
    <QuizBackgroundPicture
      slug="mypolitics"
      colors={COLORS}
      mode="dark"
      frame={FRAME}
      placement={placement}
      fade={fade}
    />,
  ).container.firstElementChild as HTMLElement;

describe("<QuizBackgroundPicture />", () => {
  it("draws the shapes of its frame over its whole place, without the base colour, which would flicker in a fade", () => {
    const picture = renderPicture("measured");
    const expected = getQuizBackground({
      slug: "mypolitics",
      colors: COLORS,
      mode: "dark",
      ...FRAME,
    });

    expect(picture).toHaveClass("absolute", "inset-0");
    expect(picture.style.backgroundColor).toBe("");
    expect(picture.querySelector("svg")?.children).toHaveLength(
      expected.shapes.length,
    );
  });

  describe("given a fade between two pictures", () => {
    it("takes opposite shares of it, and the light of the new picture is added to the old one", () => {
      expect(renderPicture("measured", "out")).toHaveClass(
        "opacity-[calc(1-var(--quiz-background-fade))]",
      );
      expect(renderPicture("measured", "in")).toHaveClass(
        "opacity-(--quiz-background-fade)",
        "mix-blend-plus-lighter",
      );
    });

    it("has no share to take while it is the only picture", () => {
      expect(renderPicture("measured").className.trim()).toBe(
        "absolute inset-0",
      );
    });
  });

  describe("given a measured place", () => {
    it("stands at its own size from the top", () => {
      const svg = renderPicture("measured").querySelector("svg");

      expect(svg).toHaveAttribute("width", "375");
      expect(svg).toHaveAttribute("height", "380");
      expect(svg).toHaveAttribute("preserveAspectRatio", "xMidYMin slice");
      expect(svg).toHaveClass("absolute", "top-0", "opacity-100");
    });

    it("runs out into the base where the place is taller than it", () => {
      const edge =
        renderPicture("measured").querySelector<HTMLElement>("svg + div");

      expect(edge?.style.bottom).toBe("calc(100% - 380px)");
      expect(edge?.style.height).toBe("calc(100% - 380px)");
      expect(edge?.style.maxHeight).toBe("96px");
    });
  });

  describe("given a place that is not measured yet", () => {
    it("is out of sight", () => {
      const picture = renderPicture("hidden");

      expect(picture.querySelector("svg")).toHaveClass("opacity-0");
      expect(picture.children).toHaveLength(1);
    });
  });

  describe("given a place of a known size", () => {
    it("covers it at once, in sight", () => {
      const picture = renderPicture("covering");
      const svg = picture.querySelector("svg");

      expect(svg).toHaveAttribute("preserveAspectRatio", "xMidYMid slice");
      expect(svg).toHaveClass("size-full");
      expect(svg).not.toHaveClass("opacity-0");
      expect(picture.children).toHaveLength(1);
    });
  });
});
