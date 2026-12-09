import { Trans } from "@lingui/react/macro";
import type { FormEvent } from "react";

import type { EditorStartProps } from "./EditorStart.types";
import { StartAiForm } from "./StartAiForm/StartAiForm";
import { StartBlankForm } from "./StartBlankForm/StartBlankForm";
import { StartCopyForm } from "./StartCopyForm/StartCopyForm";
import { StartCreate } from "./StartCreate/StartCreate";
import { StartFileForm } from "./StartFileForm/StartFileForm";
import { StartModeChoice } from "./StartModeChoice/StartModeChoice";
import { StartSummary } from "./StartSummary/StartSummary";
import { useEditorStart } from "./utils/useEditorStart";

// The start of a new quiz, at /editor/new: four ways in - on one's own, with
// an AI assistant, from another quiz, from a draft file - the form of the
// chosen one, and beside it (under it on a phone) what the new quiz gets.
// The create button stores the draft and hands its id on, to be opened.
export const EditorStart = (props: EditorStartProps) => {
  const start = useEditorStart(props);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void start.create();
  };

  return (
    <div className="flex w-full flex-col overflow-hidden bg-white md:rounded-3xl md:border md:border-gi-dark-ash">
      <header className="flex flex-col gap-1 px-4 py-3 md:px-6 md:py-5">
        <h1 className="text-2xl leading-7.5 font-bold text-gi-primary">
          <Trans>Nowy quiz</Trans>
        </h1>
        <p className="hidden text-sm leading-4.5 text-gi-primary/60 md:block">
          <Trans>Wybierz, jak chcesz zacząć</Trans>
        </p>
      </header>
      <div className="flex flex-col gap-4 bg-gi-ash p-4 md:flex-row md:items-start md:gap-6 md:p-6">
        <form
          noValidate
          onSubmit={submit}
          className="flex min-w-0 flex-1 flex-col gap-5 rounded-2xl bg-white p-4 md:p-6"
        >
          <StartModeChoice mode={start.mode} onChange={start.setMode} />
          {start.mode === "blank" && (
            <StartBlankForm
              title={start.title}
              onTitleChange={start.setTitle}
            />
          )}
          {start.mode === "ai" && (
            <StartAiForm
              reply={start.reply}
              read={start.replyRead}
              onReplyChange={start.setReply}
            />
          )}
          {start.mode === "copy" && (
            <StartCopyForm
              title={start.title}
              onTitleChange={start.setTitle}
              sources={start.sources}
              query={start.query}
              onQueryChange={start.setQuery}
              sourceKey={start.sourceKey}
              onSourceChange={start.setSourceKey}
              sourceDraft={start.sourceDraft}
              choice={start.copy.choice}
              onTogglePart={start.copy.togglePart}
              onPickQuestions={start.copy.pickQuestions}
            />
          )}
          {start.mode === "file" && (
            <StartFileForm
              text={start.file.text}
              fileName={start.file.name}
              error={start.fileError}
              onChange={start.setFile}
            />
          )}
          {start.mode && (
            <StartCreate
              isDisabled={!start.canCreate}
              isCreating={start.isCreating}
              isFailed={start.isFailed}
            />
          )}
        </form>
        <StartSummary counts={start.counts} />
      </div>
    </div>
  );
};
