import type { Copy } from "@/types/quiz-draft";

const NOT_BLANK_PATTERN = /\S/;

// Whether a key holds a text in any language: an optional text is sent only
// then, so that an empty one is not sent in every language.
export const hasText = (copies: readonly Copy[], key: string): boolean =>
  copies.some((copy) => copy.key === key && NOT_BLANK_PATTERN.test(copy.value));
