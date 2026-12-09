import { Pagination } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { filterAdminSurveys } from "@/utils/admin/quizzes/filterAdminSurveys";

import { AdminLoadError } from "../../AdminLoadError/AdminLoadError";
import { AdminQuizRow } from "../AdminQuizRow/AdminQuizRow";
import { SKELETON_ROW_COUNT } from "./AdminQuizListBody.constants";
import type { AdminQuizListBodyProps } from "./AdminQuizListBody.types";

// The quizzes of the page that match the search: grey rows while the first
// page is read, a retry when it could not be, one line when nothing
// matches. While the next page is read the last one stays, faded. The pages
// show when there is more than one.
export const AdminQuizListBody = ({
  outcome,
  isUpdating,
  filter,
  search,
  onPageChange,
  onRetry,
}: AdminQuizListBodyProps) => {
  const { t } = useLingui();

  if (!outcome)
    return (
      <ul
        aria-busy
        aria-label={t`Wczytujemy quizy`}
        className="flex flex-col gap-2"
      >
        {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
          <li
            key={index}
            className="h-14 animate-pulse rounded-2xl bg-gi-ash"
          />
        ))}
      </ul>
    );

  if (outcome.kind !== "listed") return <AdminLoadError onRetry={onRetry} />;

  const { items, page, totalPages } = outcome.page;
  const surveys = filterAdminSurveys(items, filter, search);

  return (
    <div
      aria-busy={isUpdating}
      className={`flex flex-col gap-4 transition-opacity ${isUpdating ? "opacity-60" : ""}`}
    >
      {surveys.length === 0 ? (
        <p className={NOTICE_CARD_CLASS_NAME}>
          {search.trim() ? (
            <Trans>Nic nie pasuje do wyszukiwania</Trans>
          ) : filter === "in-review" ? (
            <Trans>Nic nie czeka na sprawdzenie</Trans>
          ) : (
            <Trans>Brak quizów</Trans>
          )}
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {surveys.map((survey) => (
            <AdminQuizRow key={survey.id} survey={survey} />
          ))}
        </ul>
      )}
      {totalPages > 1 && (
        <Pagination
          aria-label={t`Strony listy quizów`}
          className="self-center md:self-end"
          page={Math.min(page, totalPages)}
          totalPages={totalPages}
          onChange={onPageChange}
        />
      )}
    </div>
  );
};
