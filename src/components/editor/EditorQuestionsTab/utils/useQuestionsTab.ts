import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import type { NewQuestion } from "@/components/editor/GhostQuestion/GhostQuestion.types";
import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";
import { toCategoryOptions } from "@/utils/editor/toCategoryOptions";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { toOrientationMap } from "@/utils/editor/toOrientationMap";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";

import { isQuestionShown } from "./isQuestionShown";
import { toCategoryChips } from "./toCategoryChips";
import { toQuestionIssues } from "./toQuestionIssues";
import { toQuestionRows } from "./toQuestionRows";
import { useCreateQuestion } from "./useCreateQuestion";
import { useQuestionsDrop } from "./useQuestionsDrop";
import { useQuestionsView } from "./useQuestionsView";

// What the whole tab shares: the questions as their cards show them and the
// ones the search and chip leave, the categories with their counts, each
// card's own items of "Do uzupełnienia", the quiz's orientations for the
// pool and the matching, whether it is a phone and whether the quiz waits
// for review (then it is read, not changed). A question begun in the
// outline is always shown: the search is cleared, and a chip of another
// category falls back to "Wszystkie".
export const useQuestionsTab = () => {
  const { i18n } = useLingui();
  const { draft } = useEditorDraft();
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const questions = useMemo(() => toQuestionRows(draft), [draft]);
  const categories = useMemo(() => toCategoryOptions(draft), [draft]);
  const groups = useMemo(() => toOrientationGroups(draft, i18n), [draft, i18n]);
  const orientations = useMemo(() => toOrientationMap(groups), [groups]);
  const issues = useMemo(
    () => toQuestionIssues(validateQuizDraft(draft), i18n),
    [draft, i18n],
  );
  const view = useQuestionsView(draft, questions, categories);
  const createQuestion = useCreateQuestion();
  const onDrop = useQuestionsDrop();

  return {
    view,
    questions,
    shown: questions.filter((question) =>
      isQuestionShown(question, view.filter),
    ),
    chips: toCategoryChips(categories, questions),
    categories,
    issues,
    groups,
    orientations,
    isPhone,
    isReadOnly: draft.status !== "draft",
    onDrop,
    createQuestion: (question: NewQuestion) => {
      view.setSearch("");
      if (question.categoryId !== view.filter.categoryId) {
        view.setCategoryId(null);
      }
      createQuestion(question);
    },
  };
};
