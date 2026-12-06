import { Resvg } from "@resvg/resvg-js";
import type { ReactNode } from "react";
import satori from "satori";

import { SHARE_IMAGE_HEIGHT, SHARE_IMAGE_WIDTH } from "@/constants/share";

import { loadShareImageFonts } from "./loadShareImageFonts";

// A share image as a PNG of 1200 x 630: Satori lays the element out into an
// SVG with real text, and resvg draws that SVG. Run when the app is built.
export const renderShareImage = async (
  element: ReactNode,
): Promise<Uint8Array> => {
  const svg = await satori(element, {
    width: SHARE_IMAGE_WIDTH,
    height: SHARE_IMAGE_HEIGHT,
    fonts: await loadShareImageFonts(),
  });

  return new Resvg(svg, {
    fitTo: { mode: "width", value: SHARE_IMAGE_WIDTH },
  })
    .render()
    .asPng();
};
