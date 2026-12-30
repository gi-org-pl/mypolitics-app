import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  SWIPE_GLOW_ATTRIBUTE,
  SWIPE_GLOW_CARD_COVER,
  SWIPE_GLOW_IN_CARD,
} from "@/constants/survey-swipe-glow";

import { drawSwipeGlow } from "./drawSwipeGlow";
import { getStillSwipeGlow } from "./getStillSwipeGlow";
import { limitSwipeGlow } from "./limitSwipeGlow";
import { paintSwipeGlow } from "./paintSwipeGlow";

vi.mock("./paintSwipeGlow");
vi.mock("./limitSwipeGlow");

const GLOWS = [getStillSwipeGlow("right", 1)];

// A canvas 390 px by 844 px of the screen, painted in cells of 10 px.
const createCanvas = (place = "", hasContext = true) => {
  const canvas = document.createElement("canvas");
  const context = {
    createImageData: vi.fn((width: number, height: number) => ({
      width,
      height,
    })),
    putImageData: vi.fn(),
  };

  canvas.setAttribute(SWIPE_GLOW_ATTRIBUTE, place);
  Object.defineProperties(canvas, {
    clientWidth: { value: 390 },
    clientHeight: { value: 844 },
    getContext: { value: () => (hasContext ? context : null) },
  });

  return { canvas, context };
};

describe("drawSwipeGlow()", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("puts one painting on the page and, paler, in the card", () => {
    const page = createCanvas();
    const card = createCanvas(SWIPE_GLOW_IN_CARD);

    drawSwipeGlow([page.canvas, card.canvas], GLOWS);

    const [[painting]] = page.context.putImageData.mock.calls;

    expect(painting).toEqual({ width: 39, height: 85 });
    expect(page.canvas).toMatchObject({ width: 39, height: 85, hidden: false });
    expect(card.canvas).toMatchObject({ width: 39, height: 85, hidden: false });
    expect(paintSwipeGlow).toHaveBeenCalledExactlyOnceWith(painting, GLOWS);
    expect(limitSwipeGlow).toHaveBeenCalledExactlyOnceWith(
      painting,
      SWIPE_GLOW_CARD_COVER,
    );
    expect(limitSwipeGlow).toHaveBeenCalledAfter(page.context.putImageData);
    expect(card.context.putImageData).toHaveBeenCalledWith(painting, 0, 0);
  });

  it("takes the canvas away when there is nothing on it", () => {
    const { canvas, context } = createCanvas();

    drawSwipeGlow([canvas], []);

    expect(canvas.hidden).toBe(true);
    expect(context.putImageData).not.toHaveBeenCalled();
  });

  it("paints the rest when one canvas cannot be painted on", () => {
    const { canvas, context } = createCanvas();

    drawSwipeGlow([createCanvas("", false).canvas, canvas], GLOWS);

    expect(context.putImageData).toHaveBeenCalledOnce();
  });
});
