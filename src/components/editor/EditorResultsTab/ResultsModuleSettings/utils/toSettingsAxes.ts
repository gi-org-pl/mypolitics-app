import type { QuizDraft } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// The quiz's axes as the settings offer them: id, kind and name in the
// language the editor edits.
export const toSettingsAxes = (
  draft: Pick<QuizDraft, "axes" | "languages">,
) => {
  const lang = draft.languages.default;

  return draft.axes.map((axis) => ({
    id: axis.id,
    kind: axis.kind,
    name: readCopy(axis.copies, "name", lang, lang) ?? "",
  }));
};
