import UNICODE_RANGES from "@fontsource/noto-color-emoji/unicode.json";

import { EMOJI_FONT_FAMILY } from "@/constants/avatar/avatarDrawing";

// The .woff files of Noto Color Emoji by subset. The package's .woff2 files
// draw nothing in Chromium, so its own stylesheet (which offers them first)
// is not used.
const FOLDER = "/node_modules/@fontsource/noto-color-emoji/files";
const FILES: Record<string, string> = import.meta.glob(
  "/node_modules/@fontsource/noto-color-emoji/files/noto-color-emoji-*-400-normal.woff",
  { query: "?url", import: "default", eager: true },
);

let isRegistered = false;

// Registers the emoji font of emoji avatars once, by the code point ranges
// of its subsets: a browser downloads only the subset of an emoji it draws,
// and nothing before the first emoji avatar.
export const loadEmojiFont = () => {
  if (isRegistered || typeof FontFace === "undefined") return;
  isRegistered = true;
  // The package names its subsets "[0]", "[1]", ... by the files' numbers.
  for (const [name, unicodeRange] of Object.entries(UNICODE_RANGES)) {
    const subset = name.slice(1, -1);
    const file = FILES[`${FOLDER}/noto-color-emoji-${subset}-400-normal.woff`];

    // A subset without its file (renamed in a package update) is skipped
    // rather than registered with a broken address.
    if (!file) continue;
    document.fonts.add(
      new FontFace(EMOJI_FONT_FAMILY, `url("${file}") format("woff")`, {
        unicodeRange,
        display: "swap",
      }),
    );
  }
};
