import type { MessageDescriptor } from "@lingui/core";

import type { ImageRules } from "@/components/editor/ImageDrop/ImageDrop.types";

// One image of the quiz: the key that points at its asset, and what its
// field says and accepts.
export interface QuizImageField {
  key: string; // "image.banner", "image.logo"
  label: MessageDescriptor;
  requirements: MessageDescriptor;
  shape: "wide" | "square";
  rules: ImageRules;
}
