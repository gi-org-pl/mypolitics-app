import {
  QUIET_BUTTON_CLASS_NAME,
  TALL_BUTTON_CLASS_NAME,
} from "@/constants/button";

// The skip button under the answers is text, not an answer: centred, in the
// colour of the answer labels.
export const SKIP_CLASS_NAME = `${QUIET_BUTTON_CLASS_NAME} self-center text-gi-dark-gray`;

// The continue button in its place: the white pill of a checkpoint card.
export const CONTINUE_CLASS_NAME = `${TALL_BUTTON_CLASS_NAME} w-full bg-background text-gi-dark-gray`;
