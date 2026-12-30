import { AnswerList } from "@/components/editor/AnswerList/AnswerList";
import { AnswerMatching } from "@/components/editor/AnswerMatching/AnswerMatching";
import { toAnswerListItems } from "@/utils/editor/questions/toAnswerListItems";
import { toMatchingAnswers } from "@/utils/editor/questions/toMatchingAnswers";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import type { QuestionPanelProps } from "./QuestionPanel.types";

// The sub-tab of the open card the list fills: Odpowiedzi - the answers with
// their steps and weights - or Dopasowanie - the orientations each answer
// supports. Only the open card has one, so its answers are read here.
export const QuestionPanel = ({
  questionId,
  panel,
  groups,
  orientations,
  isReadOnly,
  actions,
}: QuestionPanelProps) => {
  const { draft } = useEditorDraft();
  const question = draft.questions.find(({ id }) => id === questionId);
  const lang = draft.languages.default;

  if (!question) return null;

  return (
    <div
      inert={isReadOnly}
      data-read-only={isReadOnly || undefined}
      className="w-full"
    >
      {panel === "answers" ? (
        <AnswerList
          questionId={questionId}
          answers={toAnswerListItems(question, lang)}
          onTextChange={(answerId, text) =>
            actions.setAnswerText(questionId, answerId, text)
          }
          onStepChange={(answerId, step) =>
            actions.setAnswerStep(questionId, answerId, step)
          }
          onWeightChange={(answerId, weight) =>
            actions.setAnswerWeight(questionId, answerId, weight)
          }
          onReorder={(ids) => actions.reorderAnswers(questionId, ids)}
          onAdd={(text) => actions.addAnswer(questionId, text)}
          onAddScale={() => actions.addScale(questionId)}
        />
      ) : (
        <AnswerMatching
          questionId={questionId}
          answers={toMatchingAnswers(question, orientations, lang)}
          groups={groups}
          onChange={(answerId, ids) =>
            actions.setMatching(questionId, answerId, ids)
          }
        />
      )}
    </div>
  );
};
