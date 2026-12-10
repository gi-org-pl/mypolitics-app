import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { AnswerMatching } from "@/components/editor/AnswerMatching/AnswerMatching";
import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { toMatchingAnswers } from "@/components/editor/EditorQuestionsTab/QuestionsList/QuestionPanel/utils/toMatchingAnswers";
import { QuestionCard } from "@/components/editor/QuestionCard/QuestionCard";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { toOrientationMap } from "@/utils/editor/toOrientationMap";
import { doNothing } from "@/utils/function/doNothing";
import { readText } from "@/utils/quiz-draft/to-app/readText";

import type { EditorLandingQuestionProps } from "./EditorLandingQuestion.types";

// One question of an example quiz as the editor's questions tab shows it:
// its card open on the matching sub-tab, with the orientations each answer
// supports.
export const EditorLandingQuestion = ({
  draft,
  index,
}: EditorLandingQuestionProps) => {
  const { i18n } = useLingui();
  const groups = useMemo(() => toOrientationGroups(draft, i18n), [draft, i18n]);
  const orientations = useMemo(() => toOrientationMap(groups), [groups]);
  const question = draft.questions[index];
  const lang = draft.languages.default;

  if (!question) return null;

  return (
    <EditorDragAndDrop onDrop={doNothing}>
      <QuestionCard
        question={{
          id: question.id,
          number: index + 1,
          text: readText(question.copies, "text", lang, lang) ?? "",
          explanation: "",
          categoryId: null,
          answerCount: question.answers.length,
        }}
        categories={[]}
        isExpanded
        tab="matching"
        renderPanel={() => (
          <AnswerMatching
            questionId={question.id}
            answers={toMatchingAnswers(question, orientations, lang)}
            groups={groups}
            onChange={doNothing}
          />
        )}
        onExpandedChange={doNothing}
        onTabChange={doNothing}
        onTextChange={doNothing}
        onExplanationChange={doNothing}
        onCategoryChange={doNothing}
        onDuplicate={doNothing}
        onDelete={doNothing}
      />
    </EditorDragAndDrop>
  );
};
