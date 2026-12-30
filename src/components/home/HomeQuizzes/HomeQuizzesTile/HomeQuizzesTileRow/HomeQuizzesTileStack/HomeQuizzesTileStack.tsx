import { useLingui } from "@lingui/react";

import { QuizThumbnail } from "@/components/shared/QuizThumbnail/QuizThumbnail";
import { readQuizText } from "@/utils/quiz-catalogue/readQuizText";

import { HOME_QUIZZES_STACK_CLASS_NAMES } from "../../../HomeQuizzes.constants";
import type { HomeQuizzesTileStackProps } from "./HomeQuizzesTileStack.types";

// The picture of the tile's phone row: three pictures of other quizzes laid
// over each other like a fanned stack, each edged in the row's colour.
// Decoration: the count beside it says it.
export const HomeQuizzesTileStack = ({
  pictures,
}: HomeQuizzesTileStackProps) => {
  const { i18n } = useLingui();

  return (
    <span
      aria-hidden="true"
      data-testid="home-quizzes-tile-stack"
      className="relative block h-16 w-20.5 shrink-0"
    >
      {pictures.map(({ key, quiz, offset }, index) => (
        <span
          key={key}
          className={`absolute flex rounded-xl ring-2 ring-gi-ash ${HOME_QUIZZES_STACK_CLASS_NAMES[index] ?? ""}`}
        >
          <QuizThumbnail
            slug={quiz.slug}
            name={readQuizText(quiz.name, i18n)}
            colors={quiz.colors}
            orientations={quiz.orientations}
            shift={{ offset, isShifting: false }}
            size="small"
          />
        </span>
      ))}
    </span>
  );
};
