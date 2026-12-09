import { AI_REPLY_QUOTE_LENGTH } from "@/constants/ai-authoring";

// What a reply wrote, as a problem quotes it back: a text as it is, anything
// else as JSON, cut to a length that fits a line.
export const quoteReplyValue = (
  value: unknown,
  maxLength: number = AI_REPLY_QUOTE_LENGTH,
): string => {
  const text =
    typeof value === "string"
      ? value
      : (JSON.stringify(value) ?? String(value));

  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
};
