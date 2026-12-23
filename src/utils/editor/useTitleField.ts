import {
  type ChangeEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

// A title typed in place - the quiz's, a result module's, an axis's, in an
// input or in a text area that wraps it: what is typed stays in the field
// until Enter (which adds no line) or leaving the field saves it, trimmed,
// when it changed; Escape puts back the saved title, and goes on to what is
// around the field only when there was nothing to put back. A title changed
// from outside (a reload) shows up as long as the author is not typing.
type TitleElement = HTMLInputElement | HTMLTextAreaElement;

export const useTitleField = (
  title: string,
  onRename: (title: string) => void,
) => {
  const [value, setValue] = useState(title);
  const isTypingRef = useRef(false);
  const isCancelledRef = useRef(false);

  useEffect(() => {
    if (!isTypingRef.current) setValue(title);
  }, [title]);

  return {
    value,
    onFocus: () => {
      isTypingRef.current = true;
    },
    onChange: (event: ChangeEvent<TitleElement>) =>
      setValue(event.target.value),
    onKeyDown: (event: KeyboardEvent<TitleElement>) => {
      if (event.key === "Enter") {
        event.preventDefault();
        event.currentTarget.blur();
      }
      if (event.key === "Escape") {
        if (value !== title) event.stopPropagation();
        isCancelledRef.current = true;
        setValue(title);
        event.currentTarget.blur();
      }
    },
    onBlur: () => {
      isTypingRef.current = false;

      if (isCancelledRef.current) {
        isCancelledRef.current = false;
        return;
      }

      const trimmed = value.trim();

      setValue(trimmed);
      if (trimmed !== title) onRename(trimmed);
    },
  };
};
