import type { I18n } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import { EDITOR_TAB_LABELS } from "@/constants/editor";
import { RESULT_MODULE_GLOSSARY_ENTRY } from "@/constants/glossary";
import type { GlossaryEntryId } from "@/types/glossary";
import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";
import { findGlossaryEntry } from "@/utils/glossary/findGlossaryEntry";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

const MODULE_ENTRIES: Partial<Record<string, GlossaryEntryId>> =
  RESULT_MODULE_GLOSSARY_ENTRY;

// What an item of "Do uzupełnienia" is about, in the words of the screen:
// "Pytanie 2" for a question or one of its answers, "Oś: Miasto" for an axis,
// "Wyniki: Ranking" for a module, and the tab's name for the quiz as a whole.
export const getIssueTitle = (
  issue: QuizDraftIssue,
  draft: QuizDraft,
  i18n: I18n,
): string => {
  const { entityId } = issue;
  const lang = draft.languages.default;
  const question = draft.questions.find(
    ({ id, answers }) =>
      id === entityId || answers.some((answer) => answer.id === entityId),
  );

  if (question) {
    return i18n._(msg`Pytanie ${question.position + 1}`);
  }

  const axis = draft.axes.find(({ id }) => id === entityId);

  if (axis) {
    const name = readCopy(axis.copies, "name", lang, lang)?.trim();

    return name
      ? i18n._(msg`Oś: ${name}`)
      : i18n._(msg`Oś ${axis.position + 1}`);
  }

  const module = draft.resultModules.find(({ id }) => id === entityId);

  if (module) {
    const entryId = MODULE_ENTRIES[module.type];
    const entry = entryId ? findGlossaryEntry(entryId) : undefined;
    const type = entry ? i18n._(entry.term) : i18n._(msg`Moduł`);

    return i18n._(msg`Wyniki: ${type}`);
  }

  return i18n._(EDITOR_TAB_LABELS[issue.tab]);
};
