// The three ideas for the start of a quiz, to be judged side by side:
// - bars: the play triangle splits into the three bars of the myPolitics
//   sign and slides back together when pressed,
// - compass: a quadrant sweeps round the button like a needle and the
//   taker's dot lands in it,
// - progress: six segments in the quiz colours fill up like answered
//   questions.
export type StartButtonConcept = "bars" | "compass" | "progress";

// A round 1:1 button with the play triangle only, or a long pill with the
// word "Rozpocznij" and the triangle.
export type StartButtonShape = "round" | "pill";

// What the button stands on: a light page (a teal button) or a dark picture
// such as the hero of the home page (a white button).
export type StartButtonSurface = "light" | "dark";

export interface StartButtonProps {
  concept: StartButtonConcept;
  shape: StartButtonShape;
  surface?: StartButtonSurface;
  isMotionReduced?: boolean; // true shows the still version whatever the system says; otherwise the system setting and the stop-motion button decide
  onClick?: () => void;
}

// What every concept's moving part gets from the button. Still, a concept
// draws its picture at rest and nothing in it moves; the button keeps only
// its change of colour.
export interface StartButtonMotionProps {
  shape: StartButtonShape;
  surface: StartButtonSurface;
  isStill: boolean;
}
