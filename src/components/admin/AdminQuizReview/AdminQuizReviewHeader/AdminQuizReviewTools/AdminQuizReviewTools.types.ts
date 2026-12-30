import type { AdminQuizReviewHeaderProps } from "../AdminQuizReviewHeader.types";

export type AdminQuizReviewToolsProps = Pick<
  AdminQuizReviewHeaderProps,
  "canAssignOwner" | "onOpen" | "onOpenInEditor" | "isOpeningInEditor"
>;
