// The first paragraph of a text whose paragraphs are parted by empty lines.
export const getFirstParagraph = (text: string): string =>
  text.trim().split(/\r?\n\s*\n/)[0];
