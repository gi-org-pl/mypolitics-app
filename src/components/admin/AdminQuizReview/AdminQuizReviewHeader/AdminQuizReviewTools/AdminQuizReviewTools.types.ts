import type { AdminQuizReviewHeaderProps } from "../AdminQuizReviewHeader.types";

export type AdminQuizReviewToolsProps = Pick<
  AdminQuizReviewHeaderProps,
  "surveyId" | "canAssignOwner" | "onOpen"
>;
