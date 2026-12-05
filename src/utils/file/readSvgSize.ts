const toPixels = (value: string | null): number | undefined => {
  const match = value?.trim().match(/^(\d+(?:\.\d+)?)(px)?$/);

  return match ? Number(match[1]) : undefined;
};

// The size an SVG declares: its width and height in pixels, or else the
// size of its viewBox. A browser may decode an SVG without them as 0 x 0 or
// at a size of its own, so the declared one is the size to check. Nothing
// when it declares neither, or is not an SVG.
export const readSvgSize = (
  text: string,
): { width: number; height: number } | undefined => {
  const svg = new DOMParser().parseFromString(
    text,
    "image/svg+xml",
  ).documentElement;

  if (svg.nodeName !== "svg") return undefined;

  const width = toPixels(svg.getAttribute("width"));
  const height = toPixels(svg.getAttribute("height"));

  if (width !== undefined && height !== undefined) return { width, height };

  const box = svg
    .getAttribute("viewBox")
    ?.trim()
    .split(/[\s,]+/)
    .map(Number);

  return box?.length === 4 && box.every(Number.isFinite)
    ? { width: box[2], height: box[3] }
    : undefined;
};
