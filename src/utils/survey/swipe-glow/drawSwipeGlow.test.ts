import { beforeEach, describe, expect, it, vi } from "vitest";

import { drawSwipeGlow } from "./drawSwipeGlow";
import { getStillSwipeGlow } from "./getStillSwipeGlow";
import { paintSwipeGlow } from "./paintSwipeGlow";

vi.mock("./paintSwipeGlow");

const GLOWS = [getStillSwipeGlow("right", 1)];

// A canvas 390 px by 844 px of the screen, painted in cells of 10 px.
const createCanvas = (hasContext = true) => {
  const canvas = document.createElement("canvas");
  const context = {
    createImageData: vi.fn((width: number, height: number) => ({
      width,
      height,
    })),
    putImageData: vi.fn(),
  };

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

  it("puts the painting on the canvas", () => {
    const { canvas, context } = createCanvas();

    drawSwipeGlow(canvas, GLOWS);

    const [[painting]] = context.putImageData.mock.calls;

    expect(painting).toEqual({ width: 39, height: 85 });
    expect(canvas).toMatchObject({ width: 39, height: 85, hidden: false });
    expect(paintSwipeGlow).toHaveBeenCalledExactlyOnceWith(painting, GLOWS);
  });

  it("takes the canvas away when there is nothing on it", () => {
    const { canvas, context } = createCanvas();

    drawSwipeGlow(canvas, []);

    expect(canvas.hidden).toBe(true);
    expect(context.putImageData).not.toHaveBeenCalled();
  });

  it("paints nothing where there is no canvas, or none to paint on", () => {
    drawSwipeGlow(null, GLOWS);
    drawSwipeGlow(createCanvas(false).canvas, GLOWS);

    expect(paintSwipeGlow).not.toHaveBeenCalled();
  });
});
