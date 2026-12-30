import type { AdminQuizReviewHeaderProps } from "../AdminQuizReviewHeader.types";

export type AdminQuizHeadlineProps = Pick<
  AdminQuizReviewHeaderProps,
  "survey" | "slugs" | "status" | "isPublic" | "type" | "versions"
>;
