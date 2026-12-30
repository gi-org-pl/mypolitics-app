import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  QUIZ_BACKGROUND_DEFAULT_FRAME,
  QUIZ_BACKGROUND_REDRAW_DELAY_MS,
} from "@/constants/quiz-background";
import { getQuizBackground } from "@/utils/quiz-background/getQuizBackground";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { QuizBackground } from "./QuizBackground";

const COLORS = ["#945BA4", "#4EB96F"];

// Lays every element out at this size; the band takes it as its own.
const layOut = (width: number, height: number) =>
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    left: 0,
    top: 0,
    width,
    height,
  } as DOMRect);

describe("<QuizBackground />", () => {
  afterEach(() => {
    vi.useRealTimers();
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

    it("keeps the picture out of sight, so it is not swapped for the measured one", () => {
      const { container } = render(
        <QuizBackground slug="mypolitics" colors={COLORS} mode="dark" />,
      );

      expect(container.querySelector("svg")).toHaveClass("opacity-0");
    });

    it("draws the shapes at the intensity it is given", () => {
      const { container } = render(
        <QuizBackground
          slug="mypolitics"
          colors={COLORS}
          mode="dark"
          intensity={0.4}
        />,
      );
      const expected = getQuizBackground({
        slug: "mypolitics",
        colors: COLORS,
        mode: "dark",
        intensity: 0.4,
        ...QUIZ_BACKGROUND_DEFAULT_FRAME,
      });
      const paints = [...(container.querySelector("svg")?.children ?? [])].map(
        (shape) => shape.getAttribute("fill") ?? shape.getAttribute("stroke"),
      );

      expect(paints).toEqual(
        expected.shapes.map(({ attributes }) =>
          attributes.fill === "none" ? attributes.stroke : attributes.fill,
        ),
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
    it("draws for the size of the band, at the picture's own size", () => {
      mockResizeObserver();
      layOut(375, 380);

      const { container } = render(
        <QuizBackground slug="mypolitics" colors={COLORS} mode="dark" />,
      );
      const svg = container.querySelector("svg");

      expect(svg).toHaveAttribute("viewBox", "0 0 375 380");
      expect(svg).toHaveAttribute("width", "375");
      expect(svg).toHaveAttribute("height", "380");
      expect(svg).toHaveClass("absolute", "top-0", "left-1/2", "min-w-full");
      expect(svg).toHaveAttribute("preserveAspectRatio", "xMidYMin slice");
      expect(svg).not.toHaveClass("size-full");
      expect(svg).toHaveClass("opacity-100", "transition-opacity");
      expect(svg).not.toHaveClass("opacity-0");
    });
  });

  describe("given the size of the place it is in", () => {
    it("draws for that size at once, in sight, and measures nothing", () => {
      const { observers } = mockResizeObserver();

      layOut(375, 380);

      const { container } = render(
        <QuizBackground
          slug="mypolitics"
          colors={COLORS}
          mode="dark"
          frame={{ width: 600, height: 750 }}
        />,
      );
      const svg = container.querySelector("svg");

      expect(svg).toHaveAttribute("viewBox", "0 0 600 750");
      expect(svg).not.toHaveClass("opacity-0");
      expect(svg).not.toHaveClass("transition-opacity");
      expect(observers).toHaveLength(0);
    });
  });

  describe("given a band whose height moves within its picture", () => {
    it("keeps every shape where it was, on every step", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const rect = layOut(1440, 1000);
      const { container } = render(
        <QuizBackground slug="filozoficzny" colors={COLORS} mode="light" />,
      );
      const svg = container.querySelector("svg");
      const first = svg?.outerHTML;

      for (const height of [1000, 990, 960, 900, 820, 760, 900, 1000]) {
        rect.mockReturnValue({
          left: 0,
          top: 0,
          width: 1440,
          height,
        } as DOMRect);
        act(() => observers[0].callback([], {} as ResizeObserver));
        act(() => vi.advanceTimersByTime(QUIZ_BACKGROUND_REDRAW_DELAY_MS));

        expect(container.querySelector("svg")).toBe(svg);
        expect(svg?.outerHTML).toBe(first);
      }
    });
  });

  describe("given a band that outgrows its picture", () => {
    it("draws one new, taller picture once the band keeps its size", () => {
      vi.useFakeTimers();
      const { observers } = mockResizeObserver();
      const rect = layOut(1440, 1000);
      const { container } = render(
        <QuizBackground slug="filozoficzny" colors={COLORS} mode="light" />,
      );
      const svg = container.querySelector("svg");
      const first = svg?.outerHTML;

      for (const height of [1010, 1020, 1040]) {
        rect.mockReturnValue({
          left: 0,
          top: 0,
          width: 1440,
          height,
        } as DOMRect);
        act(() => observers[0].callback([], {} as ResizeObserver));
        act(() => vi.advanceTimersByTime(QUIZ_BACKGROUND_REDRAW_DELAY_MS / 2));

        expect(svg?.outerHTML).toBe(first);
      }
      act(() => vi.advanceTimersByTime(QUIZ_BACKGROUND_REDRAW_DELAY_MS));

      expect(container.querySelector("svg")).toHaveAttribute(
        "viewBox",
        "0 0 1440 1248",
      );
    });
  });

  describe("given a band that needs another picture", () => {
    const FADE = { cancel: vi.fn(), onfinish: () => undefined };

    // Draws the background and takes its band to another width.
    const renderResized = () => {
      vi.useFakeTimers();

      const { observers } = mockResizeObserver();
      const rect = layOut(1440, 400);
      const { container } = render(
        <QuizBackground slug="filozoficzny" colors={COLORS} mode="dark" />,
      );
      const first = container.querySelector("svg");

      rect.mockReturnValue({
        left: 0,
        top: 0,
        width: 900,
        height: 400,
      } as DOMRect);
      act(() => observers[0].callback([], {} as ResizeObserver));
      act(() => vi.advanceTimersByTime(QUIZ_BACKGROUND_REDRAW_DELAY_MS));

      return { container, first };
    };

    const getViewBoxes = (container: Element) =>
      [...container.querySelectorAll("svg")].map((svg) =>
        svg.getAttribute("viewBox"),
      );

    beforeEach(() => {
      Object.defineProperty(Element.prototype, "animate", {
        value: vi.fn(() => FADE),
        configurable: true,
      });
    });

    afterEach(() => {
      Reflect.deleteProperty(Element.prototype, "animate");
    });

    it("fades from the old picture to the new one", () => {
      stubReducedMotion(false);

      const { container, first } = renderResized();

      expect(getViewBoxes(container)).toEqual(["0 0 1440 400", "0 0 900 400"]);
      expect(container.querySelector("svg")).toBe(first);

      act(() => FADE.onfinish());

      expect(getViewBoxes(container)).toEqual(["0 0 900 400"]);
    });

    it("keeps the base colour out of the fade: only the band has it, and the pictures mix in a group of their own", () => {
      stubReducedMotion(false);

      const { container } = renderResized();
      const band = container.firstElementChild as HTMLElement;
      const group = band.firstElementChild;
      const pictures = [...(group?.children ?? [])] as HTMLElement[];

      expect(band.style.backgroundColor).not.toBe("");
      expect(group).toHaveClass("isolate");
      expect(pictures.map(({ style }) => style.backgroundColor)).toEqual([
        "",
        "",
      ]);
      expect(pictures[0]).toHaveClass(
        "opacity-[calc(1-var(--quiz-background-fade))]",
      );
      expect(pictures[1]).toHaveClass("opacity-(--quiz-background-fade)");

      act(() => FADE.onfinish());

      expect(group?.children).toHaveLength(1);
      expect(group?.firstElementChild).not.toHaveClass(
        "opacity-(--quiz-background-fade)",
      );
    });

    it("draws only the new picture under reduced motion", () => {
      stubReducedMotion(true);

      const { container } = renderResized();

      expect(getViewBoxes(container)).toEqual(["0 0 900 400"]);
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
