import { AdminLoadError } from "@/components/admin/AdminLoadError/AdminLoadError";
import { useQuizCountMessage } from "@/utils/quiz-list/useQuizCountMessage";

import type { AdminQuizListProps } from "./AdminQuizList.types";
import { AdminQuizListResults } from "./AdminQuizListResults/AdminQuizListResults";
import { AdminQuizListSkeleton } from "./AdminQuizListSkeleton/AdminQuizListSkeleton";
import { AdminQuizToolbar } from "./AdminQuizToolbar/AdminQuizToolbar";

// The quizzes of the panel: the toolbar that narrows and orders them, and a
// table of one row per project. It holds no list state: the filters come in
// and every change goes out.
export const AdminQuizList = ({
  status,
  listing,
  hasCards,
  senders,
  filters,
  onChange,
  onRetry,
}: AdminQuizListProps) => {
  const resultCount = listing?.resultCount ?? 0;
  const message = useQuizCountMessage(status, resultCount);

  return (
    <div className="flex w-full flex-col gap-4">
      <AdminQuizToolbar
        filters={filters}
        counts={listing?.counts}
        resultCount={resultCount}
        hasSolves={hasCards}
        onChange={onChange}
      />
      <p role="status" className="sr-only">
        {message}
      </p>
      {status === "loading" && <AdminQuizListSkeleton />}
      {status === "failed" && <AdminLoadError onRetry={onRetry} />}
      {listing && (
        <AdminQuizListResults
          listing={listing}
          hasCards={hasCards}
          senders={senders}
          filters={filters}
          onChange={onChange}
        />
      )}
    </div>
  );
};
