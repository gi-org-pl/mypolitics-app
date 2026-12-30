// Holds back the cover of a painting, softly: what is light stays as it is,
// and the denser it is, the more it gives way, up to `most` (0-1).
export const limitSwipeGlow = (
  { data }: Pick<ImageData, "data">,
  most: number,
) => {
  for (let index = 3; index < data.length; index += 4) {
    data[index] /= Math.hypot(1, data[index] / (most * 255));
  }
};
