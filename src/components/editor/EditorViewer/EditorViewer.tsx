import { Trans } from "@lingui/react/macro";
import { useMemo, useState } from "react";

import { EDITOR_TAB_PANELS } from "@/constants/editor-panels";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { useEditorTab } from "@/utils/editor/useEditorTab";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

import { EditorDraftProvider } from "../EditorDraftProvider/EditorDraftProvider";
import { EditorNotice } from "../EditorNotice/EditorNotice";
import { EditorSheet } from "../EditorSheet/EditorSheet";
import { VIEWER_CLASS_NAME, VIEWER_COUNTS } from "./EditorViewer.constants";
import type { EditorViewerProps } from "./EditorViewer.types";
import { EditorViewerHeader } from "./EditorViewerHeader/EditorViewerHeader";

// A quiz in the editor's view, to be read only: the same tabs with the same
// content, and none of the steps of an author. The tabs take no edits from
// a quiz past its draft, so the copy in memory counts as an approved one,
// whatever the status of the quiz is.
export const EditorViewer = ({
  draft,
  backLink,
  onEdit,
  isOpening,
  isOpenFailed = false,
}: EditorViewerProps) => {
  const [store] = useState(() => createMemoryDraftStore());
  const [tab, setTab] = useEditorTab();
  const shown = useMemo(
    () => ({ ...draft, status: "approved" as const }),
    [draft],
  );
  const language = draft.languages.default;

  return (
    <div className={VIEWER_CLASS_NAME}>
      <EditorViewerHeader
        title={readCopy(draft.copies, "title", language, language)}
        backLink={backLink}
        onEdit={onEdit}
        isOpening={isOpening}
      />
      <div role="status">
        {isOpenFailed && (
          <EditorNotice>
            <Trans>
              Nie udało się otworzyć quizu w edytorze. Spróbuj za chwilę.
            </Trans>
          </EditorNotice>
        )}
      </div>
      <EditorDraftProvider store={store} draft={shown}>
        <EditorSheet tab={tab} counts={VIEWER_COUNTS} onChange={setTab}>
          {EDITOR_TAB_PANELS[tab]}
        </EditorSheet>
      </EditorDraftProvider>
    </div>
  );
};
