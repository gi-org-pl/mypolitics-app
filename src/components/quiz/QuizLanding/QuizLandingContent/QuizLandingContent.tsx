import { useMemo } from "react";

import { hasVisibleIdentities } from "@/utils/orientation/hasVisibleIdentities";
import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";

import { QuizClosingBand } from "../../QuizClosingBand/QuizClosingBand";
import { QuizExampleResults } from "../../QuizExampleResults/QuizExampleResults";
import { QuizHowItWorks } from "../../QuizHowItWorks/QuizHowItWorks";
import { QuizIdentityGallery } from "../../QuizIdentityGallery/QuizIdentityGallery";
import { QuizLandingBand } from "../../QuizLandingBand/QuizLandingBand";
import { QuizLearnSection } from "../../QuizLearnSection/QuizLearnSection";
import { QuizSimilarQuizzes } from "../../QuizSimilarQuizzes/QuizSimilarQuizzes";
import { QuizStickyStart } from "../../QuizStickyStart/QuizStickyStart";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";
import { hasQuizResults } from "./utils/hasQuizResults";

// The sections of the landing page of a quiz, top to bottom: the band of the
// quiz, its example results with the action that starts it, what a person
// learns about themselves, the identities it can give, similar quizzes, how
// it works and the closing band; on a phone the start stays at hand in a bar
// at the bottom. A quiz the app holds no answers or result modules for (only
// what the home page knows) has no examples and no learn rows; a quiz that
// cannot be started from here has no closing band and no bar. The bands
// alternate: the gallery is light, so similar quizzes stand on white after it
// and on a light band when there is no gallery. The examples are computed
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

  return (
    <>
      <QuizLandingBand survey={survey} slug={slug} start={start} />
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
      <QuizSimilarQuizzes
        slug={slug}
        isOnLightBand={!hasVisibleIdentities(survey.orientations)}
        colors={colors}
      />
      <QuizHowItWorks />
      {start && (
        <>
          <QuizClosingBand slug={slug} colors={colors} start={start} />
          <QuizStickyStart start={start} />
        </>
      )}
    </>
  );
};
