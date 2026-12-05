import { readBlobText } from "./readBlobText";
import { readSvgSize } from "./readSvgSize";

// The width and height of an image file in pixels, read by letting the
// browser decode it - or, for an SVG, the size it declares. Rejects when the
// file is not an image it can decode, or an SVG that declares no size.
export const readImageSize = async (
  file: Blob,
): Promise<{ width: number; height: number }> => {
  if (file.type === "image/svg+xml") {
    const size = readSvgSize(await readBlobText(file));

    if (!size) throw new Error("The SVG declares no size");

    return size;
  }

  return decodeImageSize(file);
};

const decodeImageSize = (
  file: Blob,
): Promise<{ width: number; height: number }> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: image.naturalWidth, height: image.naturalHeight });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("The file is not an image the browser can read"));
    };
    image.src = url;
  });
