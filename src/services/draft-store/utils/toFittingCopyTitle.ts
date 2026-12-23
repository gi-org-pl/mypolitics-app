import { QUIZ_TITLE_MAX_LENGTH } from "@/constants/quiz-draft";

// A title marked as a copy, its end cut off when it would be over the limit
// of a title with the mark.
export const toFittingCopyTitle = (
  title: string,
  toCopyTitle: (title: string) => string,
): string => {
  const marked = toCopyTitle(title);
  const excess = marked.length - QUIZ_TITLE_MAX_LENGTH;

  if (excess <= 0) return marked;

  return toCopyTitle([...title].slice(0, -excess).join("").trimEnd());
};
