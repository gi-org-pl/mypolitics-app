import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type { NameEditing } from "../FriendName.types";

// Editing a name in place: the field opens with the name in it and the focus
// on it; Enter or the confirm control hands the text over - unless it is the
// name as it was, which would freeze a default name as one given by the
// taker - and Escape drops it.
// Either way the focus goes back to the control that started it, so it is
// not lost with the field.
export const useNameEditing = (
  name: string,
  onRename: (name: string) => void,
): NameEditing => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const fieldRef = useRef<HTMLInputElement>(null);
  const controlRef = useRef<HTMLButtonElement>(null);
  const hasEdited = useRef(false);

  useEffect(() => {
    if (isEditing) {
      fieldRef.current?.focus();
      fieldRef.current?.select();
    } else if (hasEdited.current) {
      controlRef.current?.focus();
    }
  }, [isEditing]);

  const start = useCallback(() => {
    setDraft(name);
    setIsEditing(true);
    hasEdited.current = true;
  }, [name]);

  const confirm = useCallback(
    (event?: FormEvent) => {
      event?.preventDefault();
      if (draft.trim() !== name) onRename(draft);
      setIsEditing(false);
    },
    [draft, name, onRename],
  );

  const cancelOnEscape = useCallback((event: KeyboardEvent) => {
    if (event.key !== "Escape") return;

    event.preventDefault();
    setIsEditing(false);
  }, []);

  return {
    isEditing,
    draft,
    setDraft,
    start,
    confirm,
    cancelOnEscape,
    fieldRef,
    controlRef,
  };
};
