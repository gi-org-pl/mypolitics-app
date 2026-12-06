import { Trans } from "@lingui/react/macro";

import { StartTitleField } from "../StartTitleField/StartTitleField";
import type { StartCopyFormProps } from "./StartCopyForm.types";
import { StartCopyParts } from "./StartCopyParts/StartCopyParts";
import { StartSourceList } from "./StartSourceList/StartSourceList";

// "Z innego quizu": the new quiz's title, the quiz to copy from, and - once
// that quiz is read - the parts to copy.
export const StartCopyForm = ({
  title,
  onTitleChange,
  sources,
  query,
  onQueryChange,
  sourceKey,
  onSourceChange,
  sourceDraft,
  choice,
  onTogglePart,
  onPickQuestions,
}: StartCopyFormProps) => (
  <>
    <StartTitleField value={title} onChange={onTitleChange} isCopy />
    <StartSourceList
      sources={sources}
      query={query}
      onQueryChange={onQueryChange}
      sourceKey={sourceKey}
      onChange={onSourceChange}
    />
    {sourceDraft.status === "loading" && (
      <p role="status" className="text-sm leading-5 text-gi-primary/70">
        <Trans>Wczytuję quiz…</Trans>
      </p>
    )}
    {sourceDraft.status === "failed" && (
      <p role="alert" className="text-sm leading-5 text-gi-red">
        <Trans>Nie udało się wczytać tego quizu. Wybierz inny.</Trans>
      </p>
    )}
    {sourceDraft.status === "ready" && (
      <StartCopyParts
        source={sourceDraft.draft}
        choice={choice}
        onTogglePart={onTogglePart}
        onPickQuestions={onPickQuestions}
      />
    )}
  </>
);
