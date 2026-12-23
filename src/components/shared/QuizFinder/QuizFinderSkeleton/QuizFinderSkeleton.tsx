import { ANSWER_COUNT } from "./QuizFinderSkeleton.constants";

// The place of the finder's first question while the quizzes it chooses
// from are read: the question beside its answers, as `QuizFinderStep` lays
// them out.
export const QuizFinderSkeleton = () => (
  <div
    aria-hidden="true"
    className="grid w-full animate-pulse grid-cols-1 gap-4 motion-reduce:animate-none lg:grid-cols-[minmax(0,26.25rem)_minmax(0,1fr)] lg:items-center lg:gap-x-25"
  >
    <div className="flex flex-col gap-3">
      <span className="size-12 rounded-full bg-background/70" />
      <span className="h-18 rounded-3xl bg-background/70" />
    </div>
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
      {Array.from({ length: ANSWER_COUNT }, (_, index) => (
        <span key={index} className="h-14 rounded-2xl bg-background/70" />
      ))}
    </div>
  </div>
);
