import type { ReactNode } from "react";

export interface QuizClosingBandProps {
  slug: string; // seeds the background
  colors: readonly (string | undefined)[]; // the colours of the background, stable between renders
  action?: ReactNode; // under the line, made for a dark background
}
