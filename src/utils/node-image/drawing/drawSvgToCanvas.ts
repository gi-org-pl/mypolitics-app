import {
  NODE_IMAGE_DRAW_PAUSE_MS,
  NODE_IMAGE_DRAWS_MAX,
} from "@/constants/node-image";
import { wait } from "@/utils/async/wait";

import { isSamePicture } from "./isSamePicture";
import { loadImage } from "./loadImage";

interface CanvasSize {
  width: number;
  height: number;
}

// Draws an SVG image over a canvas of the given size, again and again until
// two drawings in a row are the same: only then are its fonts and images
// surely in it.
export const drawSvgToCanvas = async (
  src: string,
  { width, height }: CanvasSize,
): Promise<HTMLCanvasElement> => {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });

  if (!context) throw new Error("The browser gives no canvas");

  canvas.width = width;
  canvas.height = height;

  let last: ImageData | undefined;

  for (let draws = 0; draws < NODE_IMAGE_DRAWS_MAX; draws += 1) {
    const image = await loadImage(src);

    await wait(NODE_IMAGE_DRAW_PAUSE_MS);
    context.clearRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    const drawing = context.getImageData(0, 0, width, height);

    if (last && isSamePicture(last, drawing)) break;

    last = drawing;
  }

  return canvas;
};
