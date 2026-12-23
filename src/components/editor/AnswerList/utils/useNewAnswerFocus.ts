import { useLayoutEffect, useRef } from "react";

// After an answer is created from the outline row, the focus moves to the
// new answer's text, with the caret after what was typed, so that typing
// goes on there. `expect` is called just before the answer is created; the
// first answer id that was not in the list before takes the focus.
export const useNewAnswerFocus = (answerIds: readonly string[]) => {
  const listRef = useRef<HTMLOListElement | null>(null);
  const knownRef = useRef<readonly string[] | null>(null);

  useLayoutEffect(() => {
    const known = knownRef.current;

    if (!known) return;

    const added = answerIds.find((id) => !known.includes(id));

    if (!added) return;

    knownRef.current = null;

    const text = listRef.current?.querySelector<HTMLTextAreaElement>(
      `[data-answer-id="${added}"] textarea`,
    );

    text?.focus();
    text?.setSelectionRange(text.value.length, text.value.length);
  }, [answerIds]);

  return {
    listRef,
    expect: () => {
      knownRef.current = answerIds;
    },
  };
};
