import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MOTION_PAUSE_STORAGE_KEY } from "@/constants/motion";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import type { QuizBackgroundFrame } from "../QuizBackground.types";
import { useQuizBackgroundPictures } from "./useQuizBackgroundPictures";

const FIRST: QuizBackgroundFrame = { width: 1000, height: 400 };
const SECOND: QuizBackgroundFrame = { width: 700, height: 400 };
const THIRD: QuizBackgroundFrame = { width: 600, height: 400 };
const FOURTH: QuizBackgroundFrame = { width: 500, height: 400 };

interface FadeStub {
  element: Element;
  cancel: ReturnType<typeof vi.fn>;
  onfinish: (() => void) | null;
}

const Pictures = ({
  frame,
  isInSight = true,
}: {
  frame: QuizBackgroundFrame;
  isInSight?: boolean;
}) => {
  const { pictures, topRef } = useQuizBackgroundPictures(frame, isInSight);

  return pictures.map((picture, index) => (
    <div key={picture.key} ref={index === pictures.length - 1 ? topRef : null}>
      {picture.frame.width}
    </div>
  ));
};

// The widths of the drawn pictures, from the lowest to the topmost.
const getWidths = (container: Element) =>
  [...container.children].map(({ textContent }) => Number(textContent));

describe("useQuizBackgroundPictures()", () => {
  let fades: FadeStub[];
  const animate = vi.fn(function (this: Element) {
    const fade: FadeStub = { element: this, cancel: vi.fn(), onfinish: null };

    fades.push(fade);

    return fade;
  });

  beforeEach(() => {
    fades = [];
    animate.mockClear();
    Object.defineProperty(Element.prototype, "animate", {
      value: animate,
      configurable: true,
    });
    stubReducedMotion(false);
  });

  afterEach(() => {
    Reflect.deleteProperty(Element.prototype, "animate");
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  describe("given one frame", () => {
    it("draws one picture and fades nothing", () => {
      const { container } = render(<Pictures frame={FIRST} />);

      expect(getWidths(container)).toEqual([1000]);
      expect(animate).not.toHaveBeenCalled();
    });
  });

  describe("given a first measurement, after a picture that is out of sight", () => {
    it("replaces the picture in place, without a fade", () => {
      const { container, rerender } = render(
        <Pictures frame={FIRST} isInSight={false} />,
      );
      const picture = container.firstElementChild;

      rerender(<Pictures frame={SECOND} />);

      expect(getWidths(container)).toEqual([700]);
      expect(container.firstElementChild).toBe(picture);
      expect(animate).not.toHaveBeenCalled();
    });
  });

  describe("given a new frame", () => {
    it("fades the new picture in over the old one, which stays as it was", () => {
      const { container, rerender } = render(<Pictures frame={FIRST} />);
      const old = container.firstElementChild;

      rerender(<Pictures frame={SECOND} />);

      expect(getWidths(container)).toEqual([1000, 700]);
      expect(container.firstElementChild).toBe(old);
      expect(animate).toHaveBeenCalledTimes(1);
      expect(animate).toHaveBeenCalledWith([{ opacity: 0 }, { opacity: 1 }], {
        duration: 800,
        easing: "ease-in-out",
      });
      expect(fades[0].element).toBe(container.lastElementChild);
    });

    it("removes the old picture when the fade ends", () => {
      const { container, rerender } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);

      const next = container.lastElementChild;

      act(() => fades[0].onfinish?.());

      expect(getWidths(container)).toEqual([700]);
      expect(container.firstElementChild).toBe(next);
      expect(animate).toHaveBeenCalledTimes(1);
    });
  });

  describe("given more frames during a fade", () => {
    it("lets the fade end and then fades to the last of them only", () => {
      const { container, rerender } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);
      rerender(<Pictures frame={THIRD} />);
      rerender(<Pictures frame={FOURTH} />);

      expect(getWidths(container)).toEqual([1000, 700]);
      expect(animate).toHaveBeenCalledTimes(1);

      act(() => fades[0].onfinish?.());

      expect(getWidths(container)).toEqual([700, 500]);
      expect(animate).toHaveBeenCalledTimes(2);

      act(() => fades[1].onfinish?.());

      expect(getWidths(container)).toEqual([500]);
      expect(animate).toHaveBeenCalledTimes(2);
    });
  });

  describe("given reduced motion", () => {
    it("replaces the picture at once", () => {
      stubReducedMotion(true);

      const { container, rerender } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);

      expect(getWidths(container)).toEqual([700]);
      expect(animate).not.toHaveBeenCalled();
    });

    it("replaces the picture at once for a visitor who stopped the movement", () => {
      window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, "true");

      const { container, rerender } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);

      expect(getWidths(container)).toEqual([700]);
      expect(animate).not.toHaveBeenCalled();
    });

    it("ends a fade that is under way", () => {
      const setReduced = stubReducedMotion(false);
      const { container, rerender } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);
      act(() => setReduced(true));

      expect(getWidths(container)).toEqual([700]);
      expect(fades[0].cancel).toHaveBeenCalled();
    });
  });

  describe("given a browser that cannot animate", () => {
    it("replaces the picture at once", () => {
      Reflect.deleteProperty(Element.prototype, "animate");

      const { container, rerender } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);

      expect(getWidths(container)).toEqual([700]);
    });
  });

  describe("when the background is taken away during a fade", () => {
    it("cancels the fade", () => {
      const { rerender, unmount } = render(<Pictures frame={FIRST} />);

      rerender(<Pictures frame={SECOND} />);
      unmount();

      expect(fades[0].cancel).toHaveBeenCalled();
    });
  });
});
