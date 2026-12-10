import type { MessageDescriptor } from "@lingui/core";

import type { AdminFailure } from "@/types/admin";

export interface AdminQuizTagsProps {
  tags: string[]; // the tags of the quiz, as shown while they are saved
  failure?: AdminFailure; // why the last save failed
  onToggle: (tag: string) => void;
}

// One tag the review offers: a tag of the dictionary, chosen or not, or a
// tag of the quiz the dictionary does not know, which has no name.
export interface AdminTagChip {
  value: string;
  label?: MessageDescriptor;
  isChosen: boolean;
  isDisabled: boolean;
}
