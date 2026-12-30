import type { QuizCardLayout } from "@/components/shared/QuizCard/QuizCard.types";

export interface QuizCardSkeletonProps {
  layout: QuizCardLayout;
  index?: number; // its place in the list: picks the widths of its lines and when the light reaches it
  titleLines?: number; // how many lines its name takes, on a tile and a row; default: 1
  chipCount?: number; // how many facts it has, on a tile and a row; default: all three
}

export type QuizCardSkeletonLayoutProps = Required<
  Omit<QuizCardSkeletonProps, "layout">
>;
