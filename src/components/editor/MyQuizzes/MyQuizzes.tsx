import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { MyQuizAlert } from "@/components/editor/MyQuizAlert/MyQuizAlert";
import { SendForReviewModal } from "@/components/editor/SendForReviewModal/SendForReviewModal";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import {
  MY_QUIZZES_FILES_IMPORT_MESSAGES,
  MY_QUIZZES_IMPORT_MESSAGES,
} from "@/constants/my-quizzes";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";
import { listGroupVersions } from "@/utils/my-quizzes/listGroupVersions";

import { MyQuizDeleteModal } from "./MyQuizDeleteModal/MyQuizDeleteModal";
import { MyQuizKeptCopyAlert } from "./MyQuizKeptCopyAlert/MyQuizKeptCopyAlert";
import type { MyQuizzesProps } from "./MyQuizzes.types";
import { MyQuizzesHeader } from "./MyQuizzesHeader/MyQuizzesHeader";
import { MyQuizzesList } from "./MyQuizzesList/MyQuizzesList";
import { MyQuizzesSendBar } from "./MyQuizzesSendBar/MyQuizzesSendBar";
import { MyQuizzesSendButton } from "./MyQuizzesSendButton/MyQuizzesSendButton";
import { MyQuizzesSendHeader } from "./MyQuizzesSendHeader/MyQuizzesSendHeader";
import { MyQuizzesSendStatus } from "./MyQuizzesSendStatus/MyQuizzesSendStatus";
import { MyQuizzesToolbar } from "./MyQuizzesToolbar/MyQuizzesToolbar";
import { findMyQuizPlace } from "./utils/findMyQuizPlace";
import { useDraftImport } from "./utils/useDraftImport";
import { useMyQuizHandlers } from "./utils/useMyQuizHandlers";
import { useMyQuizzesView } from "./utils/useMyQuizzesView";
import { useSendMode } from "./utils/useSendMode";
import { useSendModeFocus } from "./utils/useSendModeFocus";

// "Moje quizy" (/editor): every quiz of the author in one list - the drafts
// of this browser and the quizzes of the account - each as the quiz card it
// will become, with its status and its "more" menu. The versions of one
// quiz are one entry, the newest in front. What needs the author comes first.
// On a phone the cards are rows. Quiz files read from the title row join the
// list as drafts of this browser. A deleted quiz leaves the focus to the quiz
// beside it, the last one to the list. With at least two quizzes to send, the
// list can turn into the choice of those that go for review together, each
// version for itself, and comes back once they are sent.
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
  const sending = useSendMode({
    quizzes: actions.quizzes,
    operations,
    record: actions.record,
    onStale: state.retry,
    onSent: () => view.setFilter("all"),
  });
  const isSending = sending.progress !== undefined;
  const titleRef = useSendModeFocus(sending.isOpen, isSending);
  const canSend =
    !state.isLoading && state.account === "ready" && sending.isOffered;
  const listRef = useRef<HTMLUListElement>(null);
  const keys = view.visible.flatMap(listGroupVersions).map(getMyQuizKey);
  // The quizzes the filter hides count as still there: a quiz that could not
  // be deleted and is filtered out later was not removed.
  const hiddenKeys = actions.quizzes
    .map(getMyQuizKey)
    .filter((key) => !keys.includes(key));
  const removal = useRemovalFocus([...hiddenKeys, ...keys], (key) =>
    findMyQuizPlace(listRef.current, view.visible, key),
  );
  const fileImport = useDraftImport(operations.importFile);

  return (
    <div className="flex w-full flex-col gap-6 md:gap-8">
      <MyQuizzesSendStatus
        isOpen={sending.isOpen}
        chosenCount={sending.chosenCount}
        total={sending.total}
        progress={sending.progress}
        sent={sending.sent}
      />
      {sending.isOpen ? (
        <MyQuizzesSendHeader
          titleRef={titleRef}
          chosenCount={sending.chosenCount}
          total={sending.total}
          isSending={isSending}
        />
      ) : (
        <>
          <MyQuizzesHeader
            titleRef={titleRef}
            count={state.isLoading ? undefined : view.counts.all}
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
          {actions.keptCopy && (
            <MyQuizKeptCopyAlert
              key={actions.keptCopy.quiz.id}
              keptCopy={actions.keptCopy}
              onDismiss={actions.dismissKeptCopy}
            />
          )}
          {(view.hasFilters || canSend) && (
            <div className="flex w-full flex-col gap-3 md:flex-row md:items-start md:gap-2">
              {view.hasFilters && (
                <div className="min-w-0 flex-1">
                  <MyQuizzesToolbar
                    counts={view.counts}
                    filter={view.filter}
                    sort={view.sort}
                    onFilterChange={view.setFilter}
                    onSortChange={view.setSort}
                  />
                </div>
              )}
              {canSend && (
                <MyQuizzesSendButton
                  isLoading={sending.isOpening}
                  isDisabled={isSending || actions.busy !== undefined}
                  onOpen={() => {
                    actions.dismissFailure();
                    sending.open();
                  }}
                />
              )}
            </div>
          )}
        </>
      )}
      <MyQuizzesList
        listRef={listRef}
        groups={
          sending.isOpen
            ? sending.quizzes.map((front) => ({ front, earlier: [] }))
            : view.visible
        }
        filter={sending.isOpen ? "all" : view.filter}
        isLoading={state.isLoading}
        isEmpty={
          !state.isLoading &&
          state.quizzes.length === 0 &&
          state.account !== "loading"
        }
        account={state.account}
        layout={isPhone ? "row" : "card"}
        busy={
          actions.busy ??
          (sending.progress && {
            quizKey: sending.progress.quizKey,
            kind: "send",
          })
        }
        failures={
          actions.failure
            ? [actions.failure, ...sending.failures]
            : sending.failures
        }
        getChoice={sending.isOpen ? sending.getChoice : undefined}
        loadPreview={loadPreview}
        handlers={actions.handlers}
        onDismissFailure={(failure) => {
          if (failure === actions.failure) actions.dismissFailure();
          sending.dismissFailure(failure.quizKey);
        }}
        onRetry={() => state.retry()}
      />
      {sending.isOpen && (
        <MyQuizzesSendBar
          chosenCount={sending.chosenCount}
          isAllChosen={sending.isAllChosen}
          isDisabled={actions.busy !== undefined}
          progress={sending.progress}
          stop={sending.stop}
          onToggleAll={sending.toggleAll}
          onCancel={sending.close}
          onSend={sending.dialog.open}
          onDismissStop={sending.dismissStop}
        />
      )}
      <SendForReviewModal
        isOpen={sending.dialog.isOpen}
        count={sending.dialog.count}
        isSending={false}
        onConfirm={sending.confirm}
        onCancel={sending.dialog.close}
      />
      <MyQuizDeleteModal
        quiz={actions.deleting}
        isSignedOut={state.account === "signed-out"}
        onConfirm={() => {
          if (actions.deleting) removal.expect(getMyQuizKey(actions.deleting));
          actions.confirmDelete();
        }}
        onCancel={actions.cancelDelete}
      />
    </div>
  );
};
