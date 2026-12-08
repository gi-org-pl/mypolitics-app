import type { ReactNode } from "react";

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
  to: string; // a route of this app, or with `isExternal` an address elsewhere
  isExternal?: boolean; // true: a plain link out of the app (a quiz of the legacy app)
  viewTransition?: boolean; // the route opens with a view transition
  className?: string; // the height, padding, type size and focus outline of the place
  dataAttributes?: Record<`data-${string}`, string>; // marks other code looks for on the link
}

// A round 1:1 disc with the triangle only, inside a quiz card whose own link
// it decorates: it is not a control and has no name of its own.
export interface StartButtonRoundProps {
  shape: "round";
  tone: StartButtonTone;
  size?: StartButtonSize;
  className?: string; // what the card adds around the disc (its ring)
}

export type StartButtonProps = StartButtonPillProps | StartButtonRoundProps;
