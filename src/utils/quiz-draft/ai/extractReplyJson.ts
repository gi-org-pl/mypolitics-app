import { AI_REPLY_MAX_LENGTH } from "@/constants/ai-authoring";

// A fenced code block of Markdown, with or without a language after the
// opening fence: what is between the fences. Backticks with a quotation mark
// after them on the same line are inside a text of the JSON, which always ends
// on its line, and do not close the block.
const FENCE_PATTERN = /```[^\n`]*\n([\s\S]*?)```(?![^\n"]*")/g;

// The JSON object in a reply of an AI assistant, as text. Assistants put it
// in a code block, often with words before and after it: the longest block
// that holds an object is taken, the quiz being the longest thing a reply
// carries. With no such block, the text from the first `{` to the last `}`.
export const extractReplyJson = (
  text: string,
  maxLength: number = AI_REPLY_MAX_LENGTH,
):
  | { ok: true; json: string }
  | { ok: false; code: "empty" | "too-large" | "no-json" } => {
  if (!text.trim()) return { ok: false, code: "empty" };
  if (text.length > maxLength) return { ok: false, code: "too-large" };

  const blocks = [...text.matchAll(FENCE_PATTERN)]
    .map(([, content]) => content.trim())
    .filter((content) => content.startsWith("{"));

  if (blocks.length > 0) {
    const longest = blocks.reduce((found, block) =>
      block.length > found.length ? block : found,
    );

    return { ok: true, json: longest };
  }

  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  return start === -1 || end < start
    ? { ok: false, code: "no-json" }
    : { ok: true, json: text.slice(start, end + 1) };
};
