import {
  EMPTY_IMAGE_SOURCE,
  IMAGE_HIDDEN_ON_WIDE_SCREEN_CLASS_NAME,
  WIDE_SCREEN_MEDIA,
} from "./QuizCardImage.constants";
import type { QuizCardImageProps } from "./QuizCardImage.types";

// The image is a strip across the card: short while the card is collapsed,
// twice as tall once it is open. It loads lazily, so a picture that a wide
// screen hides is not downloaded there; `loading` comes before `src` because
// some browsers start the request as soon as the address is set. The picture
// of the featured card is the largest element of the first screen of a phone
// (Lighthouse, #295), so a priority picture loads at once and first. A
// priority picture that a wide screen hides gives wide screens an empty
// source instead, so only the screens that show it download it.
export const QuizCardImage = ({
  url,
  isTall,
  isHiddenOnWideScreen,
  isPriority = false,
}: QuizCardImageProps) => {
  const image = (
    <img
      loading={isPriority ? "eager" : "lazy"}
      fetchPriority={isPriority ? "high" : "auto"}
      src={url}
      alt=""
      className={`block w-full object-cover transition-[height] duration-300 ease-in-out motion-reduce:transition-none ${
        isTall ? "h-51" : "h-25.5"
      } ${isHiddenOnWideScreen ? IMAGE_HIDDEN_ON_WIDE_SCREEN_CLASS_NAME : ""}`}
    />
  );

  if (!isPriority || !isHiddenOnWideScreen) {
    return image;
  }

  return (
    <picture className="contents">
      <source media={WIDE_SCREEN_MEDIA} srcSet={EMPTY_IMAGE_SOURCE} />
      {image}
    </picture>
  );
};
