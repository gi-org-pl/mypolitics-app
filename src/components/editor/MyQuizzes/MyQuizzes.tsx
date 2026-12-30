import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import {
  MY_QUIZZES_FILES_IMPORT_MESSAGES,
  MY_QUIZZES_IMPORT_MESSAGES,
} from "@/constants/my-quizzes";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

import { MyQuizDeleteModal } from "./MyQuizDeleteModal/MyQuizDeleteModal";
import type { MyQuizzesProps } from "./MyQuizzes.types";
import { MyQuizzesHeader } from "./MyQuizzesHeader/MyQuizzesHeader";
import { MyQuizzesList } from "./MyQuizzesList/MyQuizzesList";
import { MyQuizzesToolbar } from "./MyQuizzesToolbar/MyQuizzesToolbar";
import { useDraftImport } from "./utils/useDraftImport";
import { useMyQuizHandlers } from "./utils/useMyQuizHandlers";
import { useMyQuizzesView } from "./utils/useMyQuizzesView";

// "Moje quizy" (/editor): every quiz of the author in one list - the drafts
// of this browser and the quizzes of the account - each as the quiz card it
// will become, with its status and its "more" menu. What needs the author
// comes first. On a phone the cards are rows. Quiz files read from the
// title row join the list as drafts of this browser. A deleted quiz leaves
// the focus to the quiz beside it, the last one to the list.
export const MyQuizzes = ({
  state,
  loadPreview,
  copyToDevice,
  startNewVersion,
  operations,
}: MyQuizzesProps) => {
  const { i18n } = useLingui();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const actions = useMyQuizHandlers({
    quizzes: state.quizzes,
    copyToDevice,
    startNewVersion,
    operations,
    onStale: state.retry,
  });
  const view = useMyQuizzesView(actions.quizzes);
  const listRef = useRef<HTMLUListElement>(null);
  const keys = view.visible.map(getMyQuizKey);
  // The quizzes the filter hides count as still there: a quiz that could not
  // be deleted and is filtered out later was not removed.
  const hiddenKeys = actions.quizzes
    .map(getMyQuizKey)
    .filter((key) => !keys.includes(key));
  const removal = useRemovalFocus([...hiddenKeys, ...keys], (key) =>
    key === undefined
      ? listRef.current
      : listRef.current?.querySelectorAll<HTMLElement>("article")[
          keys.indexOf(key)
        ],
  );
  const fileImport = useDraftImport(operations.importFile);

  return (
    <div className="flex w-full flex-col gap-6 md:gap-8">
      <MyQuizzesHeader
        count={state.isLoading ? undefined : state.quizzes.length}
        isImporting={fileImport.isImporting}
        onImport={fileImport.pick}
      />
      {fileImport.failures.map((failure) => (
        <MyQuizAlert
          key={failure.problem}
          message={i18n._(
            fileImport.isBatch
              ? MY_QUIZZES_FILES_IMPORT_MESSAGES[failure.problem](
                  failure.fileNames.join(", "),
                )
              : MY_QUIZZES_IMPORT_MESSAGES[failure.problem],
          )}
          isFramed
          onDismiss={() => fileImport.dismiss(failure)}
        />
      ))}
      {view.hasFilters && (
        <MyQuizzesToolbar
          counts={view.counts}
          filter={view.filter}
          sort={view.sort}
          onFilterChange={view.setFilter}
          onSortChange={view.setSort}
        />
      )}
      <MyQuizzesList
        listRef={listRef}
        quizzes={view.visible}
        isLoading={state.isLoading}
        isEmpty={
          !state.isLoading &&
          state.quizzes.length === 0 &&
          state.account !== "loading"
        }
        account={state.account}
        layout={isPhone ? "row" : "card"}
        busy={actions.busy}
        failure={actions.failure}
        loadPreview={loadPreview}
        handlers={actions.handlers}
        onDismissFailure={actions.dismissFailure}
        onRetry={() => state.retry()}
      />
      <MyQuizDeleteModal
        quiz={actions.deleting}
        onConfirm={() => {
          if (actions.deleting) removal.expect(getMyQuizKey(actions.deleting));
          actions.confirmDelete();
        }}
        onCancel={actions.cancelDelete}
      />
    </div>
  );
};
