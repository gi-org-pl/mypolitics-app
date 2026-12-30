import { Pagination } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { QuizEmptyState } from "@/components/shared/QuizEmptyState/QuizEmptyState";
import { NO_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { countActiveAdminQuizFilters } from "@/utils/admin/quiz-list/countActiveAdminQuizFilters";

import { AdminQuizTable } from "../AdminQuizTable/AdminQuizTable";
import type { AdminQuizListResultsProps } from "./AdminQuizListResults.types";

// What the quizzes read come to: the table with its pages, one line for a
// tab that holds nothing, or a way back from filters nothing meets.
export const AdminQuizListResults = ({
  listing: { rows, page, totalPages },
  hasCards,
  senders,
  filters,
  onChange,
}: AdminQuizListResultsProps) => {
  const { t } = useLingui();
  const { tab, query } = filters;

  if (rows.length === 0)
    return query.trim() || countActiveAdminQuizFilters(filters) > 0 ? (
      <QuizEmptyState
        query={query}
        onClear={() => onChange({ ...NO_ADMIN_QUIZ_FILTERS, query: "" })}
      />
    ) : (
      <p className={NOTICE_CARD_CLASS_NAME}>
        {tab === "in-review" ? (
          <Trans>Nic nie czeka na sprawdzenie</Trans>
        ) : (
          <Trans>Brak quizów</Trans>
        )}
      </p>
    );

  return (
    <>
      <AdminQuizTable
        rows={rows}
        tab={tab}
        sort={filters.sort}
        hasCards={hasCards}
        senders={senders}
        onSortChange={(sort) => onChange({ sort })}
      />
      {totalPages > 1 && (
        <Pagination
          aria-label={t`Strony listy quizów`}
          className="self-center md:self-end"
          page={page}
          totalPages={totalPages}
          onChange={(next) => onChange({ page: next })}
        />
      )}
    </>
  );
};
