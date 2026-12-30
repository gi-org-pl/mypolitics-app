import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";
import { QuizEmptyState } from "@/components/shared/QuizEmptyState/QuizEmptyState";
import { QuizListPlaceholder } from "@/components/shared/QuizListPlaceholder/QuizListPlaceholder";
import { QuizToolbar } from "@/components/shared/QuizToolbar/QuizToolbar";
import { useQuizCountMessage } from "@/utils/quiz-list/useQuizCountMessage";

import type { QuizListingProps } from "./QuizListing.types";

// A list of quizzes with its search and filters, the same on the home page
// and on /quizzes: the toolbar around the heading and the button that stops
// the cards' movement, then the cards of the page - or the empty state when
// no quiz matches, or the skeletons while the quizzes are read. How many
// quizzes match is announced as it changes and shown nowhere.
export const QuizListing = ({
  heading,
  status,
  listing,
  skeleton,
  children,
  onRetry,
}: QuizListingProps) => {
  const { filters, counts, matching, panelRef } = listing;
  const countMessage = useQuizCountMessage(status, matching.length);

  return (
    <div className="flex w-full flex-col gap-4 md:gap-6">
      <QuizToolbar
        filters={filters}
        counts={status === "ready" ? counts : undefined}
        resultCount={matching.length}
        onChange={listing.changeFilters}
      >
        {heading}
        <div className="ml-auto">
          <MotionPauseButton />
        </div>
      </QuizToolbar>
      <p role="status" className="sr-only">
        {countMessage}
      </p>
      <div ref={panelRef} tabIndex={-1} className="outline-none">
        <QuizListPlaceholder
          status={status}
          onRetry={onRetry}
          skeleton={skeleton}
        >
          {matching.length > 0 ? (
            children
          ) : (
            <QuizEmptyState
              query={filters.query}
              onClear={listing.clearFilters}
            />
          )}
        </QuizListPlaceholder>
      </div>
    </div>
  );
};
