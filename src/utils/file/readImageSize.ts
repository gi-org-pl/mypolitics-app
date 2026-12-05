// The width and height of an image file in pixels, read by letting the
// browser decode it. Rejects when the file is not an image it can decode.
export const readImageSize = (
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
