import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";
import { EditorCount } from "@/components/editor/EditorCount/EditorCount";
import { QUIZ_DRAFT_ISSUE_MESSAGES } from "@/constants/quiz-draft";
import { focusElement } from "@/utils/dom/focusElement";
import { EditorTodoItem } from "./EditorTodoItem/EditorTodoItem";
import type { EditorTodoListProps } from "./EditorTodoList.types";
import { getIssueTitle } from "./utils/getIssueTitle";

// The list of "Do uzupełnienia": a card under its button on a computer, a
// sheet from the bottom over the dimmed editor on a phone. It takes the focus
// when it opens; a press on the dimmed editor closes it.
export const EditorTodoList = ({
  id,
  issues,
  draft,
  onSelect,
  onClose,
}: EditorTodoListProps) => {
  const { i18n } = useLingui();
  const headingId = useId();

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className="fixed inset-0 z-40 bg-gi-dark-primary/40 md:hidden"
      />
      <section
        id={id}
        ref={focusElement}
        role="dialog"
        aria-labelledby={headingId}
        tabIndex={-1}
        className="fixed inset-x-0 bottom-0 z-50 flex max-h-[80dvh] flex-col gap-3 overflow-y-auto rounded-t-3xl bg-white px-4 pt-3 pb-6 outline-none md:absolute md:inset-x-auto md:top-full md:right-0 md:bottom-auto md:mt-2 md:w-92 md:gap-2 md:rounded-2xl md:border md:border-gi-dark-ash md:p-4"
      >
        <span
          aria-hidden
          className="mx-auto h-1 w-10 shrink-0 rounded-xs bg-gi-dark-ash md:hidden"
        />
        <h2 id={headingId} className="flex items-center gap-2">
          <span className="text-base leading-4.75 font-bold text-gi-primary">
            <Trans>Do uzupełnienia</Trans>
          </span>{" "}
          <EditorCount count={issues.length} />
        </h2>
        <ul className="flex flex-col gap-2">
          {issues.map((issue) => (
            <EditorTodoItem
              key={`${issue.code}-${issue.entityId ?? ""}`}
              title={getIssueTitle(issue, draft, i18n)}
              message={i18n._(QUIZ_DRAFT_ISSUE_MESSAGES[issue.code])}
              isBlocking={issue.blocking}
              onSelect={() => onSelect(issue)}
            />
          ))}
        </ul>
      </section>
    </>
  );
};
