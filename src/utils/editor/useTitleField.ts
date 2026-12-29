import {
  type ChangeEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";

// A title typed in place - the quiz's, a result module's, an axis's, in an
// input or in a text area that wraps it: it is saved, trimmed, with every
// change, so the draft always knows of it; the field itself keeps the spaces
// around it until the author leaves. Enter (which adds no line) leaves the
// field; Escape puts back the title from before the typing, and goes on to
// what is around the field only when there was nothing to put back. A title
// changed from outside (a reload) shows up as long as the author is not
// typing; the focus alone is no typing, for a dialog that closes gives it back
// to the field in the same moment as the title changes.
type TitleElement = HTMLInputElement | HTMLTextAreaElement;

export const useTitleField = (
  title: string,
  onRename: (title: string) => void,
) => {
  const [value, setValue] = useState(title);
  // The title from before the typing; undefined: the author is not typing.
  const titleBeforeRef = useRef<string | undefined>(undefined);
  const isCancelledRef = useRef(false);

  useEffect(() => {
    if (titleBeforeRef.current === undefined) setValue(title);
  }, [title]);

  const rename = (text: string) => {
    if (text !== title) onRename(text);
  };

  return {
    value,
    onChange: (event: ChangeEvent<TitleElement>) => {
      titleBeforeRef.current ??= title;
      setValue(event.target.value);
      rename(event.target.value.trim());
    },
    onKeyDown: (event: KeyboardEvent<TitleElement>) => {
      if (event.key === "Enter") {
        event.preventDefault();
        event.currentTarget.blur();
      }
      if (event.key === "Escape") {
        const titleBefore = titleBeforeRef.current ?? title;

        if (value !== titleBefore) event.stopPropagation();
        isCancelledRef.current = true;
        setValue(titleBefore);
        rename(titleBefore);
        event.currentTarget.blur();
      }
    },
    onBlur: () => {
      titleBeforeRef.current = undefined;

      if (isCancelledRef.current) {
        isCancelledRef.current = false;
        return;
      }

      const trimmed = value.trim();

      setValue(trimmed);
      rename(trimmed);
    },
  };
};
