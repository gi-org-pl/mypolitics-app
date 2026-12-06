import type { NewQuestion } from "@/components/editor/GhostQuestion/GhostQuestion.types";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { useNewEntityFocus } from "@/utils/editor/useNewEntityFocus";
import { createDraftId } from "@/utils/quiz-draft/createDraftId";
import { addListItem } from "@/utils/quiz-draft/operations/addListItem";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";

// Creates a question at the end from what was typed into the outline
// question, in its category, and puts the focus at the end of the new
// card's text as soon as the card is on the page - which opens the card,
// so the typing goes on there.
export const useCreateQuestion = () => {
  const { draft, apply } = useEditorDraft();
  const lang = draft.languages.default;
  const focusWhenShown = useNewEntityFocus(draft.questions.map(({ id }) => id));

  return ({ text, categoryId }: NewQuestion) => {
    const id = createDraftId();

    apply((each) =>
      setCopyValue(
        addListItem(each, "questions", {
          id,
          kind: "single",
          categoryId,
          answers: [],
          config: [],
          copies: [],
        }),
        { entity: "question", id },
        "text",
        lang,
        text,
      ),
    );
    focusWhenShown(id);
  };
};
