import { useMemo } from "react";

import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";

import { QuizExampleResults } from "../../QuizExampleResults/QuizExampleResults";
import { QuizIdentityGallery } from "../../QuizIdentityGallery/QuizIdentityGallery";
import { QuizLandingBand } from "../../QuizLandingBand/QuizLandingBand";
import { QuizLearnSection } from "../../QuizLearnSection/QuizLearnSection";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";

// The sections of the landing page of a migrated quiz, top to bottom: the
// band of the quiz, its example results with the action that starts it, and
// what a person learns about themselves, and the identities it can give.
// The other sections of #454 follow them. The examples are computed once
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
    </>
  );
};
