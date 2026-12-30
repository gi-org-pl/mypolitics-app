import { useLingui } from "@lingui/react/macro";

import { QUIZ_LANDING_CONTAINER_CLASS_NAME } from "@/constants/quiz-landing";
import {
  QUIZ_ABOUT_CLASS_NAME,
  QUIZ_ABOUT_COLUMNS_CLASS_NAME,
} from "@/constants/quiz-landing-layout";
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
    <section aria-label={t`O quizie`} className={QUIZ_ABOUT_CLASS_NAME}>
      <div className={QUIZ_LANDING_CONTAINER_CLASS_NAME}>
        <div className={QUIZ_ABOUT_COLUMNS_CLASS_NAME}>
          {hasDescription && <QuizAboutDescription text={description} />}
          {authors.length > 0 && (
            <QuizAboutAuthors authors={authors} isBesideText={hasDescription} />
          )}
        </div>
      </div>
    </section>
  );
};
