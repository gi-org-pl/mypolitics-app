import { useMediaQuery } from "./useMediaQuery";

// Whether there is a keyboard to speak of. A browser does not say so. A main
// pointer that is fine and hovers is a mouse or a trackpad: a computer, not a
// phone or a tablet held in the hands.
export const useHasKeyboard = (): boolean =>
  useMediaQuery("(hover: hover) and (pointer: fine)");
