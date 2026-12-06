import { Trans } from "@lingui/react/macro";

import { QuizCard } from "@/components/shared/QuizCard/QuizCard";

import type { QuizSectionListProps } from "./QuizSectionList.types";

// The panel of the active tab: one column on a narrow screen, two from the
// wide breakpoint and three once a card has room for its title and facts.
// The cards of a row are as tall as the tallest one.
export const QuizSectionList = ({ panel, quizzes }: QuizSectionListProps) => (
  <div role="tabpanel" id={panel.id} aria-labelledby={panel.labelledBy}>
    {quizzes.length > 0 ? (
      <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {quizzes.map((quiz) => (
          <li key={quiz.slug} className="min-w-0">
            <QuizCard quiz={quiz} />
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-base leading-[1.4] text-gi-primary">
        <Trans>Nie ma jeszcze quizów tego rodzaju.</Trans>
      </p>
    )}
  </div>
);
