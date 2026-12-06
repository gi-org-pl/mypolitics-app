import {
  type ChangeEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

// A title typed in place - the quiz's, a result module's: what is typed
// stays in the field until Enter or leaving the field saves it, trimmed,
// when it changed; Escape puts back the saved title. A title changed from
// outside (a reload) shows up as long as the author is not typing.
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
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      setValue(event.target.value),
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") event.currentTarget.blur();
      if (event.key === "Escape") {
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
