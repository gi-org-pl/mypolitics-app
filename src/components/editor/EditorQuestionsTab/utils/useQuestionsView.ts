import { use, useState } from "react";

import type {
  QuestionCardQuestion,
  QuestionCardTab,
} from "@/components/editor/QuestionCard/QuestionCard.types";
import type { CategoryOption } from "@/types/editor";
import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";
import { EditorJumpContext } from "@/utils/editor/editorJumpContext";

import { findIssuePlace } from "./findIssuePlace";
import { isQuestionShown } from "./isQuestionShown";

// How the list of Pytania is looked at: the search, the category chip, the
// one card open and the sub-tab open cards show (kept from card to card, so
// going down the list stays on Dopasowanie), and whether the Kategorie panel
// is open. A chip of a category that no longer exists falls back to
// "Wszystkie". When "Do uzupełnienia" goes to a place here, its card opens
// on the sub-tab that shows it, and a search or chip that hides the card is
// cleared - before the focus moves there.
export const useQuestionsView = (
  draft: QuizDraft,
  questions: readonly QuestionCardQuestion[],
  categories: readonly CategoryOption[],
) => {
  const pending = use(EditorJumpContext);
  const [search, setSearch] = useState("");
  const [chosenCategoryId, setCategoryId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [tab, setTab] = useState<QuestionCardTab>("answers");
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [revealed, setRevealed] = useState<QuizDraftIssue>();
  const categoryId = categories.some(({ id }) => id === chosenCategoryId)
    ? chosenCategoryId
    : null;
  const filter = { search, categoryId };

  if (pending !== revealed) {
    setRevealed(pending);

    const place = pending ? findIssuePlace(draft, pending) : null;
    const question = questions.find(({ id }) => id === place?.questionId);

    if (place && question) {
      setExpandedId(place.questionId);
      if (place.tab) setTab(place.tab);
      if (!isQuestionShown(question, filter)) {
        setSearch("");
        setCategoryId(null);
      }
    }
  }

  return {
    filter,
    setSearch,
    setCategoryId,
    expandedId,
    setExpanded: (questionId: string, isExpanded: boolean) =>
      setExpandedId(isExpanded ? questionId : null),
    tab,
    setTab,
    isCategoriesOpen,
    openCategories: () => setIsCategoriesOpen(true),
    closeCategories: () => setIsCategoriesOpen(false),
  };
};
