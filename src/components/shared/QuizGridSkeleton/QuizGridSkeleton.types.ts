import type { ReactNode } from "react";

import type { QuizCardLayout } from "@/components/shared/QuizCard/QuizCard.types";

export interface QuizGridSkeletonProps {
  count: number; // how many cards it stands for
  phoneLayout?: Extract<QuizCardLayout, "row" | "tile">; // the card the list draws on a phone; default: row
  titleLines?: number; // how many lines the names of the list take; default: 1
  chipCount?: number; // how many facts its cards have; default: all three
  children?: ReactNode; // the place of the item that closes the list
}
