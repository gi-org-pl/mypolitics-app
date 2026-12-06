// dark: white on a quiz's dark picture. light: in the brand's colour on a
// light surface.
export type QuizFactChipTone = "dark" | "light";

export interface QuizFactChipProps {
  icon: string; // the address of its icon
  label: string; // what the chip shows
  accessibleLabel?: string; // what assistive technology reads instead, when the label alone is too short to say it
  tone?: QuizFactChipTone;
}
