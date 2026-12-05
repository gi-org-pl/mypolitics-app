import { useMemo } from "react";

import { hasVisibleIdentities } from "@/utils/orientation/hasVisibleIdentities";
import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";

import { QuizExampleResults } from "../../QuizExampleResults/QuizExampleResults";
import { QuizIdentityGallery } from "../../QuizIdentityGallery/QuizIdentityGallery";
import { QuizLandingBand } from "../../QuizLandingBand/QuizLandingBand";
import { QuizLearnSection } from "../../QuizLearnSection/QuizLearnSection";
import { QuizSimilarQuizzes } from "../../QuizSimilarQuizzes/QuizSimilarQuizzes";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";

// The sections of the landing page of a migrated quiz, top to bottom: the
// band of the quiz, its example results with the action that starts it, and
// what a person learns about themselves, the identities it can give and
// similar quizzes. The end of the page (#462) follows them. The bands
// alternate: the gallery is light, so similar quizzes stand on white after
// it and on a light band when there is no gallery. The examples are computed once
// per quiz here, for every section that shows them.
export const QuizLandingContent = ({
  survey,
  slug,
}: QuizLandingContentProps) => {
  const examples = useMemo(() => getQuizExamples(survey, slug), [survey, slug]);
  const colors = useMemo(
    () => survey.orientations.map(({ color }) => color),
    [survey.orientations],
  );

  return (
    <>
      <QuizLandingBand survey={survey} slug={slug} />
      <QuizExampleResults examples={examples} slug={slug} colors={colors} />
      <QuizLearnSection survey={survey} example={examples[0]} />
      <QuizIdentityGallery survey={survey} slug={slug} colors={colors} />
      <QuizSimilarQuizzes
        slug={slug}
        isOnLightBand={!hasVisibleIdentities(survey.orientations)}
        colors={colors}
      />
    </>
  );
};
