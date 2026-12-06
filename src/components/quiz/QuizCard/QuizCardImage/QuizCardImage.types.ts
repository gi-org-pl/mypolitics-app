export interface QuizCardImageProps {
  url: string;
  isTall: boolean;
  isHiddenOnWideScreen: boolean;
  // The picture is the largest thing of the first screen (the featured
  // card on a phone): it loads at once and before the rest.
  isPriority?: boolean;
}
