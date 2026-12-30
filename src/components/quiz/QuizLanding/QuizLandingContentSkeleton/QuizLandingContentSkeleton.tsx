import { QuizLandingAboutSkeleton } from "./QuizLandingAboutSkeleton/QuizLandingAboutSkeleton";
import { QuizLandingExamplesSkeleton } from "./QuizLandingExamplesSkeleton/QuizLandingExamplesSkeleton";

// The first two sections under the band while the quiz is on its way, of the
// ones of `QuizLandingContent`: what the quiz is and the examples of its
// results. They reach past the bottom of the first screen, so the footer does
// not show and jump away. `QuizLandingLoading` says that the quiz is read.
export const QuizLandingContentSkeleton = () => (
  <div
    aria-hidden="true"
    data-testid="quiz-landing-content-skeleton"
    className="w-full"
  >
    <QuizLandingAboutSkeleton />
    <QuizLandingExamplesSkeleton />
  </div>
);
