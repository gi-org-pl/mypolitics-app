// Whether a character is in a range as CSS writes `unicode-range`: parts
// divided by commas, each one code point ("U+131"), a span ("U+0-FF") or a
// pattern ("U+4??").
export const isInUnicodeRange = (
  character: string,
  unicodeRange: string,
): boolean => {
  const codePoint = character.codePointAt(0);

  if (codePoint === undefined) return false;

  return unicodeRange.split(",").some((part) => {
    const [first, last = first] = part.trim().replace(/^u\+/i, "").split("-");

    return (
      codePoint >= Number.parseInt(first.replaceAll("?", "0"), 16) &&
      codePoint <= Number.parseInt(last.replaceAll("?", "F"), 16)
    );
  });
};
