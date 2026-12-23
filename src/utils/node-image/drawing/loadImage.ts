// An image that has loaded. Rejects when it cannot be shown.
export const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("The image cannot be shown"));
    image.src = src;
  });
