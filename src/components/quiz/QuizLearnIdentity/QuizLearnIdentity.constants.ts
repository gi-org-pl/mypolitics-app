import type { QuizLearnIdentityPieceShape } from "./QuizLearnIdentity.types";

// The three pieces, apart, around the place of the avatar (in px).
export const IDENTITY_PIECES: readonly QuizLearnIdentityPieceShape[] = [
  { x: -118, y: -64, width: 76, height: 44, radius: 22, rotation: -18 },
  { x: 112, y: -50, width: 52, height: 52, radius: 26, rotation: 0 },
  { x: 96, y: 72, width: 88, height: 40, radius: 20, rotation: 14 },
];

// The steps: the pieces apart, together, the avatar, its name and match.
export const IDENTITY_STEP_COUNT = 4;

// The match the illustration shows: an example value, not data.
export const IDENTITY_EXAMPLE_MATCH = 85;
