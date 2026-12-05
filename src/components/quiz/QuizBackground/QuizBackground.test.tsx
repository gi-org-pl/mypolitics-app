import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { QUIZ_BACKGROUND_DEFAULT_FRAME } from "@/constants/quiz-background";
import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";

import { QuizBackground } from "./QuizBackground";

const COLORS = ["#945BA4", "#4EB96F"];

describe("<QuizBackground />", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe("before the band is measured", () => {
    it("draws the picture of the default frame, scaled to cover the band", () => {
      const { container } = render(
        <QuizBackground slug="mypolitics" colors={COLORS} mode="dark" />,
      );
      const expected = getQuizBackground({
        slug: "mypolitics",
        colors: COLORS,
        mode: "dark",
        ...QUIZ_BACKGROUND_DEFAULT_FRAME,
      });
      const svg = container.querySelector("svg");

      expect(svg).toHaveAttribute("viewBox", "0 0 1440 400");
      expect(svg).toHaveAttribute("preserveAspectRatio", "xMidYMid slice");
      expect(svg?.children).toHaveLength(expected.shapes.length);
      expect(container.firstElementChild).toHaveStyle({
        backgroundColor: expected.base,
      });
      expect(container.firstElementChild).toHaveAttribute(
        "data-style",
        expected.style,
      );
    });

    it("draws the same picture on every render", () => {
      const first = render(
        <QuizBackground slug="filozoficzny" colors={[]} mode="light" />,
      ).container.innerHTML;
      const second = render(
        <QuizBackground slug="filozoficzny" colors={[]} mode="light" />,
      ).container.innerHTML;

      expect(second).toBe(first);
    });
  });

  describe("once the band is measured", () => {
    it("draws for the size of the band", () => {
      mockResizeObserver();
      vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
        left: 0,
        top: 0,
        width: 375,
        height: 380,
      } as DOMRect);

      const { container } = render(
        <QuizBackground slug="mypolitics" colors={COLORS} mode="dark" />,
      );

      expect(container.querySelector("svg")).toHaveAttribute(
        "viewBox",
        "0 0 375 380",
      );
    });
  });

  describe("for assistive technology", () => {
    it("is hidden, being decoration only", () => {
      const { container } = render(
        <QuizBackground slug="mypolitics" colors={COLORS} mode="dark" />,
      );

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
