import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";
import { getEmojiFontFaces } from "@/utils/avatar/getEmojiFontFaces";
import { unquote } from "@/utils/text/unquote";

import { getCssUrls } from "../getCssUrls";
import { getStyleRules } from "./getStyleRules";

const EVERY_CHARACTER = "U+0-10FFFF";

interface FontFaceFile {
  family: string;
  url: string;
  weight: string;
  unicodeRange: string;
}

// Every font file the app draws text with: those of the stylesheets, and
// those of the emoji font, which is registered by script and is in none.
export const getFontFaces = (): FontFaceFile[] => {
  const faces = getStyleRules().flatMap(({ rule, baseUrl }) => {
    if (!(rule instanceof CSSFontFaceRule)) return [];

    const { style } = rule;
    const [url] = getCssUrls(style.getPropertyValue("src"));

    return url
      ? [
          {
            family: unquote(style.getPropertyValue("font-family")),
            url: new URL(url, baseUrl).href,
            weight: style.getPropertyValue("font-weight") || "400",
            unicodeRange:
              style.getPropertyValue("unicode-range") || EVERY_CHARACTER,
          },
        ]
      : [];
  });
  const emojiFaces = getEmojiFontFaces().map(({ url, unicodeRange }) => ({
    family: EMOJI_FONT_FAMILY,
    url: new URL(url, document.baseURI).href,
    weight: "400",
    unicodeRange,
  }));

  return [...faces, ...emojiFaces];
};
