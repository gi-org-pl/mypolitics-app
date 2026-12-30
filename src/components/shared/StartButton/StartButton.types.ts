import type { MouseEvent, ReactNode } from "react";

// The fill of the button: the brand's teal with white content on a light
// page, or white with teal content on a dark picture or band.
export type StartButtonTone = "primary" | "white";

// The play triangle at 16 px (a pill, a 48 px disc) or at 14 px (a 40 px
// disc of a phone row).
export type StartButtonSize = "md" | "sm";

// A long pill with the start word and the triangle: a link of its own.
export interface StartButtonPillProps {
  shape: "pill";
  tone: StartButtonTone;
  label: ReactNode;
  isContinue?: boolean; // true: the taker is partway through the quiz, so the mark is the continue icon instead of the play triangle
  isCreate?: boolean; // true: the pill starts a quiz of one's own, so the mark is the myPolitics sign with a plus instead of the play triangle
  isCompactOnPhone?: boolean; // true: on a phone the word is hidden and the place draws the pill as a disc; the word stays its name
  to: string; // a route of this app
  viewTransition?: boolean; // the route opens with a view transition
  className?: string; // the height, padding and type size of the place
  dataAttributes?: Record<`data-${string}`, string>; // marks other code looks for on the link
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void; // a press of the link, which may keep it from opening (an account asked for first)
}

// A round 1:1 disc with the triangle only, inside a quiz card whose own link
// it decorates: it is not a control and has no name of its own.
export interface StartButtonRoundProps {
  shape: "round";
  tone: StartButtonTone;
  size?: StartButtonSize;
  isContinue?: boolean; // true: the taker is partway through the quiz, so the mark is the continue icon instead of the play triangle
  title?: string; // the tooltip of the disc, for a mouse; the disc stays hidden from assistive technology
  className?: string; // what the card adds around the disc (its ring)
}

export type StartButtonProps = StartButtonPillProps | StartButtonRoundProps;
