import type { AdminQuizReviewHeaderProps } from "../AdminQuizReviewHeader.types";

export type AdminQuizReviewMovesProps = Pick<
  AdminQuizReviewHeaderProps,
  "status" | "onShowAddresses" | "onOpen"
>;
