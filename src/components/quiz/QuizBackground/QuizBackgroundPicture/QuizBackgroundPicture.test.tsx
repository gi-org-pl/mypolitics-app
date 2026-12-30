import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";

import { QuizBackgroundPicture } from "./QuizBackgroundPicture";
import type { QuizBackgroundPlacement } from "./QuizBackgroundPicture.types";

const COLORS = ["#945BA4", "#4EB96F"];
const FRAME = { width: 375, height: 380 };

const renderPicture = (placement: QuizBackgroundPlacement) =>
  render(
    <QuizBackgroundPicture
      slug="mypolitics"
      colors={COLORS}
      mode="dark"
      frame={FRAME}
      placement={placement}
    />,
  ).container.firstElementChild as HTMLElement;

describe("<QuizBackgroundPicture />", () => {
  it("draws the picture of its frame on the base over its whole place, so it covers the one under it", () => {
    const picture = renderPicture("measured");
    const expected = getQuizBackground({
      slug: "mypolitics",
      colors: COLORS,
      mode: "dark",
      ...FRAME,
    });

    expect(picture).toHaveClass("absolute", "inset-0");
    expect(picture).toHaveStyle({ backgroundColor: expected.base });
    expect(picture.querySelector("svg")?.children).toHaveLength(
      expected.shapes.length,
    );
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
