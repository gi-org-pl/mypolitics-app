import { useLingui } from "@lingui/react/macro";

import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

import { MyQuizItem } from "./MyQuizItem/MyQuizItem";
import { MyQuizzesAccountRow } from "./MyQuizzesAccountRow/MyQuizzesAccountRow";
import { MyQuizzesEmpty } from "./MyQuizzesEmpty/MyQuizzesEmpty";
import {
  MY_QUIZZES_LIST_CLASS_NAMES,
  MY_QUIZZES_SKELETON_KEYS,
} from "./MyQuizzesList.constants";
import type { MyQuizzesListProps } from "./MyQuizzesList.types";
import { MyQuizzesSkeleton } from "./MyQuizzesSkeleton/MyQuizzesSkeleton";

// The author's quizzes, one list for this browser's drafts and the
// account's quizzes. While the drafts are read, three places in grey; an
// author with nothing, the dashed "Nowy quiz"; at the end, a place for the
// account's quizzes on their way, or the row that says why they were not
// read.
export const MyQuizzesList = ({
  listRef,
  quizzes,
  isLoading,
  isEmpty,
  account,
  layout,
  busy,
  failures = [],
  getChoice,
  loadPreview,
  handlers,
  onDismissFailure,
  onRetry,
}: MyQuizzesListProps) => {
  const { t } = useLingui();

  return (
    <ul
      ref={listRef}
      aria-label={t`Moje quizy`}
      aria-busy={isLoading || account === "loading"}
      className={MY_QUIZZES_LIST_CLASS_NAMES[layout]}
    >
      {isLoading &&
        MY_QUIZZES_SKELETON_KEYS.map((key) => (
          <li key={key}>
            <MyQuizzesSkeleton layout={layout} />
          </li>
        ))}
      {isEmpty && (
        <li>
          <MyQuizzesEmpty layout={layout} />
        </li>
      )}
      {quizzes.map((quiz) => {
        const key = getMyQuizKey(quiz);

        return (
          <li key={key}>
            <MyQuizItem
              quiz={quiz}
              layout={layout}
              busy={busy?.quizKey === key ? busy.kind : undefined}
              failure={failures.find(({ quizKey }) => quizKey === key)}
              choice={getChoice?.(quiz)}
              loadPreview={loadPreview}
              handlers={handlers}
              onDismissFailure={onDismissFailure}
            />
          </li>
        );
      })}
      {!isLoading && account === "loading" && (
        <li>
          <MyQuizzesSkeleton layout={layout} />
        </li>
      )}
      {(account === "signed-out" || account === "failed") && (
        <li>
          <MyQuizzesAccountRow state={account} onRetry={onRetry} />
        </li>
      )}
    </ul>
  );
};
