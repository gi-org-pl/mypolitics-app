import type { MessageDescriptor } from "@lingui/core";

// One image of the quiz: the key that points at its asset, and what its
// field says.
export interface QuizImageField {
  key: string; // "image.banner", "image.logo"
  label: MessageDescriptor;
}
