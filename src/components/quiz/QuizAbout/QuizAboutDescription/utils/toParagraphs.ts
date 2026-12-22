// The paragraphs of a quiz's description, by its line breaks. The marks of
// bold text some authors type are left out.
export const toParagraphs = (text: string): string[] =>
  text
    .replaceAll("**", "")
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
