import { NODE_IMAGE_WIDTH } from "@/constants/node-image";

import { createStandaloneClone } from "./clone/createStandaloneClone";
import { drawSvgToCanvas } from "./drawing/drawSvgToCanvas";
import { toSvgDataUri } from "./drawing/toSvgDataUri";
import { getFontCss } from "./styles/getFontCss";
import { getPageCss } from "./styles/getPageCss";

// An element of the page as a PNG that is always as wide: a copy of it, with
// the styles, fonts and images it needs put into it, is drawn as an SVG image
// onto a canvas. It is made of what the browser already has, on this device
// alone. Rejects when the browser cannot draw it.
export const renderNodeToPng = async (node: HTMLElement): Promise<Blob> => {
  const width = node.offsetWidth;
  const height = node.offsetHeight;

  if (!width || !height) throw new Error("The element has no size");

  const [clone, fontCss] = await Promise.all([
    createStandaloneClone(node),
    getFontCss(node),
  ]);
  const svg = toSvgDataUri(clone, {
    css: `${fontCss}\n${getPageCss()}`,
    width,
    height,
  });
  const canvas = await drawSvgToCanvas(svg, {
    width: NODE_IMAGE_WIDTH,
    height: Math.round((height * NODE_IMAGE_WIDTH) / width),
  });

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("The canvas gave no picture")),
      "image/png",
    );
  });
};
