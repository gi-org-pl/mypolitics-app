// Whether two pictures have the same pixels.
export const isSamePicture = (
  { data: first }: Pick<ImageData, "data">,
  { data: second }: Pick<ImageData, "data">,
): boolean =>
  first.length === second.length &&
  first.every((value, index) => value === second[index]);
