import { useLingui } from "@lingui/react";

import { QuizThumbnail } from "@/components/shared/QuizThumbnail/QuizThumbnail";

import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";

import type { HomeQuizzesTilePeekProps } from "./HomeQuizzesTilePeek.types";

// The pictures of the other quizzes along the bottom edge of the tile, like
// the orientations of a quiz's tile: 44 px, 10 px apart, half of each seen
// below 10 px of room, centred and running past both edges under fades in
// the tile's colour. Decoration: the count on the tile says it.
export const HomeQuizzesTilePeek = ({ pictures }: HomeQuizzesTilePeekProps) => {
  const { i18n } = useLingui();

  return (
    <span
      aria-hidden="true"
      data-testid="home-quizzes-tile-peek"
      className="relative block h-8 w-full shrink-0 overflow-hidden"
    >
      <span className="absolute top-2.5 left-1/2 flex -translate-x-1/2 gap-2.5">
        {pictures.map(({ key, quiz, offset }) => (
          <QuizThumbnail
            key={key}
            slug={quiz.slug}
            name={readQuizText(quiz.name, i18n)}
            colors={quiz.colors}
            orientations={quiz.orientations}
            shift={{ offset, isShifting: false }}
            size="small"
          />
        ))}
      </span>
      <span className="absolute inset-y-0 left-0 w-18 bg-linear-to-r from-gi-ash to-transparent" />
      <span className="absolute inset-y-0 right-0 w-18 bg-linear-to-l from-gi-ash to-transparent" />
    </span>
  );
};
