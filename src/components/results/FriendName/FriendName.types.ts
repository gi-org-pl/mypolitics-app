import type { FormEvent, KeyboardEvent, RefObject } from "react";

export interface FriendNameProps {
  name: string; // the name the friend goes by: the default one, or one given here
  onRename: (name: string) => void; // an empty name gives the default one back
}

// What editing a name in place gives the name to draw.
export interface NameEditing {
  isEditing: boolean;
  draft: string; // the text of the field, as typed
  setDraft: (text: string) => void;
  start: () => void;
  confirm: (event?: FormEvent) => void;
  cancelOnEscape: (event: KeyboardEvent) => void;
  fieldRef: RefObject<HTMLInputElement | null>;
  controlRef: RefObject<HTMLButtonElement | null>; // the control that starts editing
}
