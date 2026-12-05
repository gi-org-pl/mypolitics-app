import type { ReactNode } from "react";

export type QuizCardLogoHeight = 24 | 32;

export interface QuizCardProps {
  title?: string;
  logoUrl?: string;
  logoHeight?: QuizCardLogoHeight;
  backgroundUrl?: string;
  cta?: string;
  description: ReactNode;
  tags: string[];
  isHighlighted?: boolean;
  isAlwaysExpanded?: boolean;
  isImageHiddenOnWide?: boolean;
  isShowStartText?: boolean;
  isButtonLoading?: boolean;
  isButtonDisabled?: boolean;
  // The page of the quiz: the start control is then a link to it.
  buttonHref?: string;
  onButtonClick?: () => void;
  onCardClick?: () => void;
}

export type QuizCardViewInput = Pick<
  QuizCardProps,
  | "title"
  | "logoUrl"
  | "backgroundUrl"
  | "cta"
  | "description"
  | "tags"
  | "isHighlighted"
  | "isAlwaysExpanded"
  | "isImageHiddenOnWide"
  | "onCardClick"
>;
