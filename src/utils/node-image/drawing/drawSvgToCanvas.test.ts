import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { NODE_IMAGE_DRAWS_MAX } from "@/constants/node-image";
import { wait } from "@/utils/async/wait";

import { drawSvgToCanvas } from "./drawSvgToCanvas";
import { loadImage } from "./loadImage";

vi.mock("@/utils/async/wait");
vi.mock("./loadImage");

const SIZE = { width: 4, height: 2 };

// A canvas whose drawings come out as the given pixels, one after another.
const stubCanvas = (getPixel: (draw: number) => number) => {
  const drawImage = vi.fn();

  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    clearRect: vi.fn(),
    drawImage,
    getImageData: () => ({
      data: new Uint8ClampedArray([getPixel(drawImage.mock.calls.length)]),
    }),
  } as unknown as null);

  return drawImage;
};

describe("drawSvgToCanvas()", () => {
  beforeEach(() => {
    vi.mocked(wait).mockResolvedValue(true);
    vi.mocked(loadImage).mockResolvedValue(new Image());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("draws until two drawings in a row are the same", async () => {
    const drawImage = stubCanvas((draw) => Math.min(draw, 3));
    const canvas = await drawSvgToCanvas("data:,svg", SIZE);

    expect(drawImage).toHaveBeenCalledTimes(4);
    expect([canvas.width, canvas.height]).toEqual([4, 2]);
  });

  it("stops at a limit when the drawings never settle", async () => {
    const drawImage = stubCanvas((draw) => draw);

    await drawSvgToCanvas("data:,svg", SIZE);

    expect(drawImage).toHaveBeenCalledTimes(NODE_IMAGE_DRAWS_MAX);
  });

  it("rejects when the browser gives no canvas", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

    await expect(drawSvgToCanvas("data:,svg", SIZE)).rejects.toThrow();
  });
});
