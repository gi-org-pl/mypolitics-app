import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";

import { getEmojiFontFaces } from "./getEmojiFontFaces";

let isRegistered = false;

// Registers the emoji font of emoji avatars once, by the code point ranges
// of its subsets: a browser downloads only the subset of an emoji it draws,
// and nothing before the first emoji avatar.
export const loadEmojiFont = () => {
  if (isRegistered || typeof FontFace === "undefined") return;
  isRegistered = true;

  for (const { url, unicodeRange } of getEmojiFontFaces()) {
    document.fonts.add(
      new FontFace(EMOJI_FONT_FAMILY, `url("${url}") format("woff")`, {
        unicodeRange,
        display: "swap",
      }),
    );
  }
};
