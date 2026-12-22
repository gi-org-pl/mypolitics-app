import UNICODE_RANGES from "@fontsource/noto-color-emoji/unicode.json";

// The .woff files of Noto Color Emoji by subset. The package's .woff2 files
// draw nothing in Chromium, so its own stylesheet (which offers them first)
// is not used.
const FOLDER = "/node_modules/@fontsource/noto-color-emoji/files";
const FILES: Record<string, string> = import.meta.glob(
  "/node_modules/@fontsource/noto-color-emoji/files/noto-color-emoji-*-400-normal.woff",
  { query: "?url", import: "default", eager: true },
);

interface EmojiFontFace {
  url: string;
  unicodeRange: string; // the code points the file draws, as CSS writes them
}

// The files of the emoji font, each with what it draws. The package names its
// subsets "[0]", "[1]", ... by the files' numbers. A subset without its file
// (renamed in a package update) is left out rather than given a broken
// address.
export const getEmojiFontFaces = (): EmojiFontFace[] =>
  Object.entries(UNICODE_RANGES).flatMap(([name, unicodeRange]) => {
    const subset = name.slice(1, -1);
    const url = FILES[`${FOLDER}/noto-color-emoji-${subset}-400-normal.woff`];

    return url ? [{ url, unicodeRange }] : [];
  });
