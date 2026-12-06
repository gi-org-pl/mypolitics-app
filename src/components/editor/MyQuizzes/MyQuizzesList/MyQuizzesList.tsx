import { useLingui } from "@lingui/react/macro";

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
// account's quizzes on their way, or the row that says why they are not
// there.
export const MyQuizzesList = ({
  quizzes,
  isLoading,
  isEmpty,
  account,
  layout,
  copyingId,
  loadPreview,
  onCopy,
  onRetry,
}: MyQuizzesListProps) => {
  const { t } = useLingui();

  return (
    <ul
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
      {quizzes.map((quiz) => (
        <li key={`${quiz.source}-${quiz.id}`}>
          <MyQuizItem
            quiz={quiz}
            layout={layout}
            isCopying={copyingId === quiz.id}
            loadPreview={loadPreview}
            onCopy={onCopy}
          />
        </li>
      ))}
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
