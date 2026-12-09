import { render } from "@testing-library/react";
import type { CSSProperties } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  MOTION_AMBIENT_DURATION_MS,
  MOTION_DURATION_MS,
  VALUE_DURATION_PROPERTY,
} from "@/constants/motion";

import { useSlideOnReorder } from "./useSlideOnReorder";

const ROW_HEIGHT = 40;

const List = ({ keys, pace }: { keys: string[]; pace?: string }) => {
  const attach = useSlideOnReorder(keys);

  return (
    <ul>
      {keys.map((key) => (
        <li
          key={key}
          ref={attach(key)}
          data-key={key}
          style={
            pace
              ? ({ [VALUE_DURATION_PROPERTY]: pace } as CSSProperties)
              : undefined
          }
        >
          {key}
        </li>
      ))}
    </ul>
  );
};

// Every row is ROW_HEIGHT tall, so a row's place is its position in the list.
const getPlace = (element: HTMLElement) =>
  Array.from(element.parentElement?.children ?? []).indexOf(element) *
  ROW_HEIGHT;

const animate = vi.fn();

const getSlides = () =>
  animate.mock.contexts.map((element, index) => ({
    key: (element as HTMLElement).dataset.key,
    from: animate.mock.calls[index][0][0].transform,
    duration: animate.mock.calls[index][1].duration,
  }));

describe("useSlideOnReorder()", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
    vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(
      function (this: HTMLElement) {
        return getPlace(this);
      },
    );
    HTMLElement.prototype.animate = animate;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    animate.mockReset();
    delete (HTMLElement.prototype as Partial<HTMLElement>).animate;
    window.localStorage.clear();
  });

  describe("given a list drawn for the first time", () => {
    it("moves nothing", () => {
      render(<List keys={["a", "b", "c"]} />);

      expect(animate).not.toHaveBeenCalled();
    });
  });

  describe("when two items swap places", () => {
    it("slides each from where it stood to its new place, over MOTION_DURATION_MS", () => {
      const { rerender } = render(<List keys={["a", "b", "c"]} />);

      rerender(<List keys={["b", "a", "c"]} />);

      expect(getSlides()).toEqual([
        {
          key: "b",
          from: `translate(0px, ${ROW_HEIGHT}px)`,
          duration: MOTION_DURATION_MS,
        },
        {
          key: "a",
          from: `translate(0px, ${-ROW_HEIGHT}px)`,
          duration: MOTION_DURATION_MS,
        },
      ]);
    });
  });

  describe("given a list in a place with the ambient pace", () => {
    it("slides the items at that pace", () => {
      const pace = `${MOTION_AMBIENT_DURATION_MS}ms`;
      const { rerender } = render(<List keys={["a", "b"]} pace={pace} />);

      rerender(<List keys={["b", "a"]} pace={pace} />);

      expect(getSlides().map(({ duration }) => duration)).toEqual([
        MOTION_AMBIENT_DURATION_MS,
        MOTION_AMBIENT_DURATION_MS,
      ]);
    });
  });

  describe("when an item is taken out and the rest keep their order", () => {
    it("leaves the movement to the list", () => {
      const { rerender } = render(<List keys={["a", "b", "c"]} />);

      rerender(<List keys={["b", "c"]} />);

      expect(animate).not.toHaveBeenCalled();
    });
  });

  describe("when the list is drawn again in the same order", () => {
    it("moves nothing", () => {
      const { rerender } = render(<List keys={["a", "b"]} />);

      rerender(<List keys={["a", "b"]} />);

      expect(animate).not.toHaveBeenCalled();
    });
  });

  describe("under reduced motion", () => {
    it("puts the items in their new places at once", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );
      const { rerender } = render(<List keys={["a", "b"]} />);

      rerender(<List keys={["b", "a"]} />);

      expect(animate).not.toHaveBeenCalled();
    });
  });
});
