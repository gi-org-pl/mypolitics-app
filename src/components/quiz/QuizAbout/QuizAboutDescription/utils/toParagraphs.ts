import { decodeMarkdownCharacters } from "./decodeMarkdownCharacters";
import { stripMarkdownMarks } from "./stripMarkdownMarks";

// The paragraphs of a quiz's description, by its line breaks, as plain text:
// a description written in the editor is Markdown.
export const toParagraphs = (text: string): string[] =>
  text
    .split(/\n+/)
    .map((line) => decodeMarkdownCharacters(stripMarkdownMarks(line)).trim())
    .filter(Boolean);
