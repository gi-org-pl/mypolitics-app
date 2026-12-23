// A string with no end runs to the end of the text, so that a long one is
// read once and not again from each of its quotes.
const STRING_PATTERN = /"(?:[^"\\]|\\.)*(?:"|\\?$)/gs;

export const escapeLineBreaks = (json: string): string =>
  json.replace(STRING_PATTERN, (text) =>
    text.replaceAll("\r", "\\r").replaceAll("\n", "\\n"),
  );
