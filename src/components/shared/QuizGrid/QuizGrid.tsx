import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { QUIZ_GRID_CLASS_NAME } from "@/constants/quiz-card";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useIsHydrated } from "@/utils/router/useIsHydrated";

import { PREHYDRATION_LAYOUTS } from "./QuizGrid.constants";
import type { QuizGridProps } from "./QuizGrid.types";

// A list of quizzes as their cards: on a phone the rows of a list, one under
// another; tiles in two columns from the tablet up and in three from the
// wide breakpoint, the tiles of a row as tall as the tallest. One more item
// can close the list in a slot of its own (the home page's tile of all
// quizzes).
// The prerendered HTML cannot know the width of the window, so until the
// page has hydrated each item holds both a row and a tile, and CSS shows the
// one that fits: the list does not jump on a phone when the script arrives.
// Hydration only takes the other one away and leaves the one that fits in its
// place: a link that is pressed at that moment has to be there when the press
// ends, or the browser makes no click of it.
export const QuizGrid = ({
  quizzes,
  headingLevel,
  children,
}: QuizGridProps) => {
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const isHydrated = useIsHydrated();
  const layout = isPhone ? "row" : "tile";
  const cards = isHydrated
    ? PREHYDRATION_LAYOUTS.filter((card) => card.layout === layout)
    : PREHYDRATION_LAYOUTS;

  return (
    <ul className={QUIZ_GRID_CLASS_NAME}>
      {quizzes.map((quiz) => (
        <li key={quiz.slug} className="min-w-0">
          {cards.map((card) => (
            <div
              key={card.layout}
              data-prehydration={isHydrated ? undefined : true}
              className={isHydrated ? "size-full" : card.className}
            >
              <QuizCard
                quiz={quiz}
                layout={card.layout}
                headingLevel={headingLevel}
              />
            </div>
          ))}
        </li>
      ))}
      {children && <li className="min-w-0">{children}</li>}
    </ul>
  );
};
