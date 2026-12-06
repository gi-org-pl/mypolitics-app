import type { MyQuizzesSkeletonProps } from "./MyQuizzesSkeleton.types";

const BAR_CLASS_NAME = "bg-gi-dark-ash motion-safe:animate-pulse";

// The place of a quiz still on its way: the shape of a card - a status, a
// title, two facts - or of a phone's row, in quiet grey. Decoration: the
// list that holds it says it is loading.
export const MyQuizzesSkeleton = ({ layout }: MyQuizzesSkeletonProps) =>
  layout === "card" ? (
    <div
      aria-hidden="true"
      data-testid="my-quizzes-skeleton"
      className="flex h-37.5 w-full flex-col gap-5 rounded-3xl bg-gi-ash p-6"
    >
      <span className={`h-7 w-24 rounded-full ${BAR_CLASS_NAME}`} />
      <span className={`h-7 w-3/5 rounded-lg ${BAR_CLASS_NAME}`} />
      <span className="flex gap-2">
        <span className={`h-10 w-17.5 rounded-full ${BAR_CLASS_NAME}`} />
        <span className={`h-10 w-27.5 rounded-full ${BAR_CLASS_NAME}`} />
      </span>
    </div>
  ) : (
    <div
      aria-hidden="true"
      data-testid="my-quizzes-skeleton"
      className="flex w-full items-center gap-3 rounded-[20px] bg-gi-ash py-2 pr-3 pl-2"
    >
      <span className={`size-16 shrink-0 rounded-[14px] ${BAR_CLASS_NAME}`} />
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className={`h-4 w-3/5 rounded-md ${BAR_CLASS_NAME}`} />
        <span className={`h-3.5 w-2/5 rounded-md ${BAR_CLASS_NAME}`} />
      </span>
    </div>
  );
