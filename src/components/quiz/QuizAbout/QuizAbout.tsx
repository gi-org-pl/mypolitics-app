import { useLingui } from "@lingui/react/macro";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import { getQuizDescription } from "@/utils/survey/getQuizDescription";

import type { QuizAboutProps } from "./QuizAbout.types";
import { QuizAboutAuthors } from "./QuizAboutAuthors/QuizAboutAuthors";
import { QuizAboutDescription } from "./QuizAboutDescription/QuizAboutDescription";

// What the quiz is and who made it, on white under the band, with no heading
// of its own. The description leads from the left edge of the page; the
// authors stand in a narrower column beside it from the laptop up and under
// it below that. Either one alone starts at the left edge; a quiz with
// neither has no section.
export const QuizAbout = ({ survey }: QuizAboutProps) => {
  const { t } = useLingui();
  const description = getQuizDescription(survey);
  const authors = survey.authors ?? [];
  const hasDescription = description !== undefined;

  if (!hasDescription && authors.length === 0) return null;

  return (
    <section
      aria-label={t`O quizie`}
      className="w-full bg-white py-10 md:py-14"
    >
      <div className={QUIZ_LANDING_CONTAINER_CLASS_NAME}>
        <div className="flex flex-col gap-6 md:gap-8 lg:flex-row lg:justify-between lg:gap-12">
          {hasDescription && <QuizAboutDescription text={description} />}
          {authors.length > 0 && (
            <QuizAboutAuthors authors={authors} isBesideText={hasDescription} />
          )}
        </div>
      </div>
    </section>
  );
};
