import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { animateSwap } from "./animateSwap";

const build = (html: string) => {
  const root = document.createElement("div");

  root.innerHTML = html;
  document.body.append(root);

  return root;
};

const placeAt = (element: Element, top: number) => {
  element.getBoundingClientRect = () => ({ top, left: 0 }) as DOMRect;
};

const getAnimate = (element: Element) =>
  (element as HTMLElement).animate as unknown as ReturnType<typeof vi.fn>;

describe("animateSwap()", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
    HTMLElement.prototype.animate = vi.fn() as never;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(HTMLElement.prototype, "animate");
    document.body.replaceChildren();
  });

  describe("given a heading drawn in both views, lower in the old one", () => {
    it("fades the rest out and in, hides the old heading and moves the new one from the old place", async () => {
      const leaving = build(
        '<ul><li id="old-1"></li><li><div data-motion-id="g2" id="old-heading"></div></li></ul>',
      );
      const entering = build(
        '<div><div data-motion-id="g2" id="new-heading"></div><div id="axes"></div></div><button id="close"></button>',
      );
      const oldHeading = leaving.querySelector("#old-heading") as HTMLElement;
      const newHeading = entering.querySelector("#new-heading") as HTMLElement;

      placeAt(oldHeading, 300);
      placeAt(newHeading, 100);

      animateSwap(entering, leaving);

      expect(oldHeading.style.visibility).toBe("hidden");
      expect(
        getAnimate(leaving.querySelector("#old-1") as Element),
      ).toHaveBeenCalledWith(
        [{ opacity: 1 }, { opacity: 0 }],
        expect.objectContaining({ duration: 150 }),
      );
      expect(
        getAnimate(entering.querySelector("#axes") as Element),
      ).toHaveBeenCalledWith(
        [{ opacity: 0 }, { opacity: 1 }],
        expect.objectContaining({ duration: 300 }),
      );

      await Promise.resolve();

      expect(getAnimate(newHeading)).toHaveBeenCalledWith(
        [
          { transform: "translate(0px, 200px)" },
          { transform: "translate(0, 0)" },
        ],
        expect.objectContaining({ duration: 300 }),
      );
    });
  });

  describe("given a heading that comes from further than a window away", () => {
    it("fades it in instead of moving it", async () => {
      const leaving = build('<div data-motion-id="g" id="old"></div>');
      const entering = build('<div data-motion-id="g" id="new"></div>');
      const newHeading = entering.querySelector("#new") as HTMLElement;

      placeAt(leaving.querySelector("#old") as Element, -2000);
      placeAt(newHeading, 100);

      animateSwap(entering, leaving);
      await Promise.resolve();

      expect(getAnimate(newHeading)).toHaveBeenCalledWith(
        [{ opacity: 0 }, { opacity: 1 }],
        expect.anything(),
      );
    });
  });

  describe("given a part only the new view has, and no old view", () => {
    it("fades it in", () => {
      const entering = build('<div data-motion-id="new" id="part"></div>');

      animateSwap(entering, undefined);

      expect(
        getAnimate(entering.querySelector("#part") as Element),
      ).toHaveBeenCalledWith(
        [{ opacity: 0 }, { opacity: 1 }],
        expect.anything(),
      );
    });
  });

  describe("given a part only the old view has", () => {
    it("fades it out", () => {
      const leaving = build('<hr data-motion-id="gone" id="part">');

      animateSwap(build("<p></p>"), leaving);

      expect(
        getAnimate(leaving.querySelector("#part") as Element),
      ).toHaveBeenCalledWith(
        [{ opacity: 1 }, { opacity: 0 }],
        expect.anything(),
      );
    });
  });
});
