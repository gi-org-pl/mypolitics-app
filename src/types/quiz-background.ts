// The procedural background of the bands of a quiz's landing page (#456).

// The twenty styles of the board "Quiz backgrounds" (Figma 7263:20195), in
// the order a quiz's hash picks them from.
export type QuizBackgroundStyle =
  | "converge"
  | "branches"
  | "condense"
  | "ripples"
  | "constellation"
  | "waves"
  | "checkgrid"
  | "spiral"
  | "cells"
  | "orbits"
  | "mosaic"
  | "trails"
  | "overlaps"
  | "halftone"
  | "stones"
  | "ribbons"
  | "answers"
  | "meeting"
  | "dotpile"
  | "flowfield";

// Dark: a dark base under white text (the quiz band, the closing band).
// Light: a light tonal base under dark text (the section bands).
export type QuizBackgroundMode = "dark" | "light";

// The quiz a background is of.
export interface QuizBackgroundSource {
  slug: string; // picks the style and seeds the picture
  colors: readonly (string | undefined)[]; // of the quiz's orientations, in the quiz's order
}

export interface QuizBackgroundRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface QuizBackgroundPoint {
  x: number;
  y: number;
}

export type QuizBackgroundElement = "circle" | "rect" | "ellipse" | "path";

// One flat shape of the picture, as an SVG element and its attributes in
// React's spelling. Each shape has one colour (its fill or its stroke); a
// shape cut out of its neighbours draws its outline in the base.
export interface QuizBackgroundShape {
  element: QuizBackgroundElement;
  attributes: Record<string, string | number>;
  color: string;
}

// How a shape is painted: filled (and cut out of its neighbours by an outline
// in the base), or drawn as a line.
export type QuizBackgroundPaint =
  | { fill: string; outline?: { color: string; width: number } }
  | { stroke: string; width: number; dashArray?: string };

export interface QuizBackgroundInput {
  slug: string; // seeds the style and every random choice
  colors: readonly (string | undefined)[]; // the colours of the quiz's orientations, in the quiz's order
  width: number;
  height: number;
  safe?: QuizBackgroundRect; // where the text of the band stands, with its margin
  mode: QuizBackgroundMode;
  intensity?: number; // 0 to 1, 1 by default: scales how much of every colour is mixed into the base, for a picture that has to stay in the background
}

export interface QuizBackground {
  style: QuizBackgroundStyle;
  base: string; // the colour of the whole band, under every shape
  width: number;
  height: number;
  shapes: QuizBackgroundShape[];
}

// What a style draws with: the area, its unit, the seeded random numbers and
// the colours, mixed into the base by where the shape stands.
export interface QuizBackgroundCanvas {
  width: number;
  height: number;
  unit: number; // U: the thickness of one fat bar; every size is a multiple of it
  diagonal: number;
  base: string;
  focus: QuizBackgroundPoint; // the point farthest from the text, where a style gathers
  random: () => number;
  tint: (
    color: string,
    strength: number,
    point: QuizBackgroundPoint,
    radius?: number,
  ) => string; // a colour or the tone, mixed into the base; quieter near the text
  colorAt: (index: number) => string; // an accent of the palette or the tone, by slot
  quiet: (point: QuizBackgroundPoint, radius?: number) => string; // a faint tonal shape
  muted: (point: QuizBackgroundPoint, radius?: number) => string; // a tonal shape a little stronger than quiet
}
