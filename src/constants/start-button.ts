import type { StartButtonSize } from "@/components/shared/StartButton/StartButton.types";

// The element whose state starts the movement of a start button: the pill
// link itself, or the quiz card that holds a round start mark. Pointed at
// with a mouse or a trackpad, holding the keyboard focus, or pressed, it
// plays the movement of the button inside. A named group, so a card or a
// hero around a start button does not start it by being pointed at.
export const START_BUTTON_GROUP_CLASS_NAME = "group/start";

// The round start, and the place a skeleton holds for it: 48 px, the play
// disc of a tile and a featured card, or 40 px on a phone row.
export const START_BUTTON_ROUND_SIZE_CLASS_NAMES: Record<
  StartButtonSize,
  string
> = {
  md: "size-12",
  sm: "size-10",
};
