import type { QuizCardLayout } from "@/components/shared/QuizCard/QuizCard.types";

// Both cards of an item before hydration, each shown only at the widths it
// is for (`PHONE_MEDIA_QUERY` ends where `md` starts). `display: none` keeps
// the other one away from screen readers and from the keyboard.
export const PREHYDRATION_LAYOUTS: readonly {
  layout: QuizCardLayout;
  className: string;
}[] = [
  { layout: "row", className: "size-full md:hidden" },
  { layout: "tile", className: "size-full max-md:hidden" },
];
