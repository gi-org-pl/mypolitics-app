export type QuizStartLinkAppearance = "primary" | "light" | "bar";

export interface QuizStartLinkProps {
  slug: string; // the quiz whose questionnaire the link opens
  appearance?: QuizStartLinkAppearance; // primary: 56 px on a light surface; light: 56 px white on a dark band; bar: 48 px across the sticky bar
  isWatched?: boolean; // false: the sticky bar does not give way to this link (the bar's own)
}
