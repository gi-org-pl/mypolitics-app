import { QuizListLoadError } from "@/components/shared/QuizListLoadError/QuizListLoadError";
import { SkeletonSwap } from "@/components/shared/SkeletonSwap/SkeletonSwap";

import type { QuizListPlaceholderProps } from "./QuizListPlaceholder.types";

// The place of a list of quizzes that is read from the API: the shapes of its
// cards while it is read, then the list, or the way to read it again when it
// could not be.
export const QuizListPlaceholder = ({
  status,
  skeleton,
  children,
  onRetry,
}: QuizListPlaceholderProps) => {
  const isLoading = status === "loading";

  return (
    <div aria-busy={isLoading}>
      <SkeletonSwap isLoading={isLoading} skeleton={skeleton}>
        {status === "failed" ? (
          <QuizListLoadError onRetry={onRetry} />
        ) : (
          children
        )}
      </SkeletonSwap>
    </div>
  );
};
