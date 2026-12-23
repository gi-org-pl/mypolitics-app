import { useMemo } from "react";

import { FundingMarks } from "@/components/shared/FundingMarks/FundingMarks";
import {
  QUIZ_LANDING_CONTAINER_CLASS_NAME,
  STICKY_START_YIELD_ATTRIBUTE,
} from "@/constants/quiz-landing";
import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { getQuizFunding } from "@/utils/survey/getQuizFunding";

import { QuizAbout } from "../../QuizAbout/QuizAbout";
import { QuizClosingBand } from "../../QuizClosingBand/QuizClosingBand";
import { QuizExampleResults } from "../../QuizExampleResults/QuizExampleResults";
import { QuizHowItWorks } from "../../QuizHowItWorks/QuizHowItWorks";
import { QuizIdentityGallery } from "../../QuizIdentityGallery/QuizIdentityGallery";
import { QuizLearnSection } from "../../QuizLearnSection/QuizLearnSection";
import { QuizSimilarQuizzes } from "../../QuizSimilarQuizzes/QuizSimilarQuizzes";
import { QuizStartLink } from "../../QuizStartLink/QuizStartLink";
import { QuizStickyStart } from "../../QuizStickyStart/QuizStickyStart";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";
import { hasQuizResults } from "./utils/hasQuizResults";

// The sections of the landing page of a quiz under its band, top to bottom:
// what the quiz is and who made it, its example results with the action that
// starts it, what a person learns about themselves, the identities it can give, how
// it works, similar quizzes, the closing band and, as on /edu, the marking of
// the programme that paid for it; on a phone the start stays at hand in a bar
// at the bottom. A quiz the app holds no answers or result
// modules for (only what the home page knows) has no examples and no learn
// rows; a quiz that cannot be started from here has no closing band and no
// bar. White sections alternate with light bands. The examples are computed
// once per quiz here, for every section that shows them.
export const QuizLandingContent = ({
  survey,
  slug,
  start,
}: QuizLandingContentProps) => {
  const hasResults = hasQuizResults(survey);
  const examples = useMemo(
    () => (hasResults ? getQuizExamples(survey, slug) : []),
    [hasResults, survey, slug],
  );
  const colors = useMemo(
    () => survey.orientations.map(({ color }) => color),
    [survey.orientations],
  );

  const funding = getQuizFunding(survey.tags);

  return (
    <>
      <QuizAbout survey={survey} />
      {examples.length > 0 && (
        <>
          <QuizExampleResults
            examples={examples}
            slug={slug}
            colors={colors}
            start={start}
          />
          <QuizLearnSection survey={survey} example={examples[0]} />
        </>
      )}
      <QuizIdentityGallery survey={survey} slug={slug} colors={colors} />
      <QuizHowItWorks />
      <QuizSimilarQuizzes slug={slug} colors={colors} />
      {start && (
        <>
          <QuizClosingBand
            slug={slug}
            colors={colors}
            action={<QuizStartLink start={start} appearance="light" />}
          />
          <QuizStickyStart start={start} />
        </>
      )}
      {funding.length > 0 && (
        <div {...{ [STICKY_START_YIELD_ATTRIBUTE]: "" }} className="bg-white">
          <div
            className={`${QUIZ_LANDING_CONTAINER_CLASS_NAME} flex flex-col gap-8 py-8 md:py-10`}
          >
            {funding.map((marks) => (
              <FundingMarks key={marks.signs.at(-1)} marks={marks} />
            ))}
          </div>
        </div>
      )}
    </>
  );
};
