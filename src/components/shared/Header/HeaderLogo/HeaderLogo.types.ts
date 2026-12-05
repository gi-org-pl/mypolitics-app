export type HeaderLogoProps = {
  // The visit the animation is played for. A new value starts it, unless it
  // is already playing; no value leaves the logo at rest.
  playId?: string;
};

// The two pieces a bar of the sign is split into by its gap: the axis on the
// left and the position on the right.
export type LogoPieceSide = "axis" | "position";

// The two colour families the sign is drawn in.
export type LogoColourFamily = "quiz" | "blue";

// A piece as it is drawn: its outline, the token class that fills it and,
// while its colour is between two tokens, the blend of the two as a CSS
// colour. The blend wins over the class; a browser that cannot read it keeps
// the class, which is the nearer of the two colours.
export type LogoPiece = {
  id: string;
  d: string;
  fillClassName: string;
  fill?: string;
};

// A share of the way from one fill class to another: 0 is the first class,
// 1 the second.
export type LogoFillBlend = {
  fromClassName: string;
  toClassName: string;
  share: number;
};

// A piece of the sign at rest, as the brand file draws it.
export type LogoRestPiece = LogoPiece & {
  row: number;
  side: LogoPieceSide;
};

// Where a piece lies: the side of its bar, the top of the bar and where the
// gap of the bar starts.
export type LogoPieceGeometry = {
  side: LogoPieceSide;
  top: number;
  gapStart: number;
};

// Where the gap of a bar is at a moment of the animation, and how far its
// pieces are from the blue family to the quiz family: 0 is blue, 1 is quiz.
export type LogoRowState = {
  gapStart: number;
  quizShare: number;
};

// One bar of the sign, in the units of the sign's own drawing.
export type LogoRow = {
  top: number;
  gapAtRest: number;
  fillClassNames: Record<LogoColourFamily, Record<LogoPieceSide, string>>;
};

// One movement of the gaps: from wherever they are to `gapByRow`, eased over
// `durationMs`, starting `startMs` after the row starts. Over the same time
// and with the same easing, the colours of the row's pieces blend from
// wherever they are to the ones of `family`.
export type LogoBeat = {
  startMs: number;
  durationMs: number;
  gapByRow: readonly number[];
  family: LogoColourFamily;
};

export type LogoAnimation = {
  pieces: readonly LogoPiece[];
  isPlaying: boolean;
};
