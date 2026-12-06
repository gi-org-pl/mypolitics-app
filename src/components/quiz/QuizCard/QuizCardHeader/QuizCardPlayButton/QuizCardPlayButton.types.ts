export interface QuizCardPlayButtonProps {
  isLight: boolean;
  isShowStartText: boolean;
  isLoading: boolean;
  // The address of the quiz: with it, the control is a link to that page,
  // so crawlers find the quiz and the browser opens it as a page.
  href?: string;
  onClick?: () => void;
}
