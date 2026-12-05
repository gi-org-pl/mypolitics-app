import { FOCUS_CLASS_NAME } from "@/constants/focus";

// The button of the cookie dialog of the legacy app: 48 px high, fully
// rounded, a 16 px bold label on one line. Its two colours are the nearest
// Athena tokens to the legacy ones.
export const CONSENT_BUTTON_CLASS_NAME = `flex h-12 cursor-pointer items-center justify-center rounded-3xl p-4 text-base leading-none font-bold whitespace-nowrap ${FOCUS_CLASS_NAME}`;

export const CONSENT_BUTTON_TONE_CLASS_NAMES = {
  dark: "bg-gi-light-primary text-white hover:bg-gi-primary",
  light: "bg-gi-light-gray text-gi-light-primary hover:bg-gi-light-gray-dark",
} as const;
