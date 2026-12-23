import { useLingui } from "@lingui/react/macro";

import { ReviewBanner } from "@/components/editor/ReviewBanner/ReviewBanner";
import { SubmitForReview } from "@/components/editor/SubmitForReview/SubmitForReview";
import { GlossaryButton } from "@/components/shared/GlossaryButton/GlossaryButton";
import { PATHS } from "@/constants/paths";
import { getTabPanelIdentity } from "@/utils/dom/getTabPanelIdentity";
import { EditorJumpContext } from "@/utils/editor/editorJumpContext";
import { EditorConflictModal } from "./EditorConflictModal/EditorConflictModal";
import { EditorLocalNotice } from "./EditorLocalNotice/EditorLocalNotice";
import { EditorSaveStatus } from "./EditorSaveStatus/EditorSaveStatus";
import type { EditorShellProps } from "./EditorShell.types";
import { EditorTabs } from "./EditorTabs/EditorTabs";
import { EditorTitle } from "./EditorTitle/EditorTitle";
import { EditorTodo } from "./EditorTodo/EditorTodo";
import { EditorTryLink } from "./EditorTryLink/EditorTryLink";
import { useEditorShell } from "./utils/useEditorShell";

// The frame around the editor's tabs. On a computer: a card with the title
// and its save status on the left, and Słowniczek, Wypróbuj, "Do
// uzupełnienia" and "Wyślij do sprawdzenia" on the right, over the tabs. On a
// phone the same controls rearrange: one row of the title, Wypróbuj and
// Słowniczek, the status line with "Do uzupełnienia n", and the send button
// in a bar at the bottom. Each control exists once; only the layout changes.
// On a phone the title spans the first two columns of a four-column grid, so
// the width "Do uzupełnienia" needs in the second row never narrows it. On a
// computer too narrow for the title and the actions side by side, the
// actions move under the title, to the right.
export const EditorShell = ({ panels }: EditorShellProps) => {
  const { t } = useLingui();
  const shell = useEditorShell();
  const panel = getTabPanelIdentity(shell.tab);

  return (
    <div className="flex w-full flex-col bg-white md:rounded-3xl md:border md:border-gi-dark-ash">
      <section
        aria-label={t`Nagłówek edytora`}
        className="grid grid-cols-[minmax(0,1fr)_auto_auto_auto] items-center gap-2 px-4 py-3 md:flex md:flex-wrap md:gap-4 md:px-6 md:py-5"
      >
        <div className="contents md:flex md:min-w-0 md:flex-1 md:basis-72 md:flex-col md:items-start md:gap-1">
          <div className="col-span-2 col-start-1 row-start-1 max-w-full min-w-0">
            <EditorTitle
              title={shell.title}
              isReadOnly={shell.isReadOnly}
              onRename={shell.rename}
            />
          </div>
          <div className="col-start-1 row-start-2 min-w-0">
            <EditorSaveStatus
              saveStatus={shell.saveStatus}
              quizStatus={shell.draft.status}
              isReady={shell.isReady}
              error={shell.error}
              accountStatus={shell.accountStatus}
              onRetry={shell.retry}
              onRetryAccount={shell.retryAccount}
              onExport={shell.exportDraft}
            />
          </div>
        </div>
        <div className="contents md:ml-auto md:flex md:shrink-0 md:items-center md:gap-2">
          <div className="col-start-4 row-start-1 md:mr-2">
            <GlossaryButton isCompactOnPhone />
          </div>
          <EditorTryLink
            to={PATHS.editorTry(shell.draft.id, shell.tab)}
            className="col-start-3 row-start-1"
          />
          <EditorTodo
            issues={shell.issues}
            draft={shell.draft}
            onSelect={shell.jump}
            className="col-span-3 col-start-2 row-start-2 justify-self-end"
          />
          <SubmitForReview
            status={shell.draft.status}
            blockingCount={shell.blockingCount}
            onRequestReview={shell.requestReview}
            onWithdraw={shell.withdraw}
            versionTarget={shell.versionTarget}
            onVersionTargetStale={shell.reloadVersionTarget}
            onPublishVersion={shell.publishNewVersion}
          />
        </div>
      </section>
      <ReviewBanner
        status={shell.draft.status}
        note={shell.draft.review?.note}
        moderationPath={shell.moderationPath}
      />
      {shell.accountStatus === "off" && (
        <EditorLocalNotice onExport={shell.exportDraft} />
      )}
      <EditorTabs
        tab={shell.tab}
        counts={shell.counts}
        onChange={shell.setTab}
      />
      <div
        role="tabpanel"
        id={panel.id}
        aria-labelledby={panel.labelledBy}
        className="flex flex-col gap-4 bg-gi-ash px-4 pt-4 pb-32 md:rounded-b-3xl md:p-6"
      >
        <EditorJumpContext value={shell.pendingIssue}>
          {panels[shell.tab]}
        </EditorJumpContext>
      </div>
      <EditorConflictModal
        isOpen={shell.saveStatus === "conflict"}
        isFromAccount={shell.error === "account-conflict"}
        isReloadFailed={shell.isReloadFailed}
        onReload={shell.reload}
        onExport={shell.exportDraft}
      />
    </div>
  );
};
