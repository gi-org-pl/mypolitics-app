import { QuizCard } from "@/components/shared/QuizCard/QuizCard";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import type { QuizGridProps } from "./QuizGrid.types";

// A list of quizzes as their cards: on a phone the rows of a list, one under
// another; tiles in two columns from the tablet up and in three from the
// wide breakpoint, the tiles of a row as tall as the tallest. One more item
// can close the list in a slot of its own (the home page's tile of all
// quizzes).
export const QuizGrid = ({ quizzes, children }: QuizGridProps) => {
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);

  return (
    <ul className="grid w-full grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
      {quizzes.map((quiz) => (
        <li key={quiz.slug} className="min-w-0">
          <QuizCard quiz={quiz} layout={isPhone ? "row" : "tile"} />
        </li>
      ))}
      {children && <li className="min-w-0">{children}</li>}
    </ul>
  );
};
