import { QuizExampleResults } from "../../QuizExampleResults/QuizExampleResults";
import { QuizLandingBand } from "../../QuizLandingBand/QuizLandingBand";
import type { QuizLandingContentProps } from "./QuizLandingContent.types";

// The sections of the landing page of a migrated quiz, top to bottom: the
// band of the quiz, then its example results with the action that starts
// it. The other sections of #454 follow them.
export const QuizLandingContent = ({
  survey,
  slug,
}: QuizLandingContentProps) => (
  <>
    <QuizLandingBand survey={survey} slug={slug} />
    <QuizExampleResults survey={survey} slug={slug} />
  </>
);
