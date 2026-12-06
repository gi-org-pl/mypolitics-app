import { Trans, useLingui } from "@lingui/react/macro";

import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { filterAdminSurveys } from "@/utils/admin/quizzes/filterAdminSurveys";

import { AdminLoadError } from "../../AdminLoadError/AdminLoadError";
import { AdminQuizRow } from "../AdminQuizRow/AdminQuizRow";
import { SKELETON_ROW_COUNT } from "./AdminQuizListBody.constants";
import type { AdminQuizListBodyProps } from "./AdminQuizListBody.types";

// The quizzes of the filter that match the search: grey rows while the list
// is read, a retry when it could not be, one line when nothing matches.
export const AdminQuizListBody = ({
  outcome,
  filter,
  search,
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

  const surveys = filterAdminSurveys(outcome.surveys, filter, search);

  if (surveys.length === 0)
    return (
      <p className={NOTICE_CARD_CLASS_NAME}>
        {search.trim() ? (
          <Trans>Nic nie pasuje do wyszukiwania</Trans>
        ) : filter === "in-review" ? (
          <Trans>Nic nie czeka na sprawdzenie</Trans>
        ) : (
          <Trans>Brak quizów</Trans>
        )}
      </p>
    );

  return (
    <ul className="flex flex-col gap-2">
      {surveys.map((survey) => (
        <AdminQuizRow key={survey.id} survey={survey} />
      ))}
    </ul>
  );
};
