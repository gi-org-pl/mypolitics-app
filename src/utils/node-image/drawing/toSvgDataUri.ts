interface SvgContent {
  css: string;
  width: number;
  height: number;
}

// An element with its styles as an SVG image. Lengths in rem are of the size
// the page has. The address is a data URI and not one of a blob: Safari lets
// no canvas be read after an SVG with HTML in it was drawn from a blob.
export const toSvgDataUri = (
  element: HTMLElement,
  { css, width, height }: SvgContent,
): string => {
  const style = document.createElement("style");

  style.textContent = css;

  const body = document.createElement("div");

  body.append(style, element);

  const content = new XMLSerializer().serializeToString(body);
  const { fontSize } = getComputedStyle(document.documentElement);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" style="font-size:${fontSize}"><foreignObject x="0" y="0" width="${width}" height="${height}">${content}</foreignObject></svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
