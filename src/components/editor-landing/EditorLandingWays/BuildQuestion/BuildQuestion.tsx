import { Trans } from "@lingui/react/macro";

import { AnswerMatching } from "@/components/editor/AnswerMatching/AnswerMatching";
import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { QuestionTextField } from "@/components/editor/QuestionCard/QuestionTextField/QuestionTextField";
import { toMatchingAnswers } from "@/utils/editor/questions/toMatchingAnswers";
import { toOrientationMap } from "@/utils/editor/toOrientationMap";
import { doNothing } from "@/utils/function/doNothing";
import { setAnswerEffects } from "@/utils/quiz-draft/operations/setAnswerEffects";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";
import { readText } from "@/utils/quiz-draft/to-app/readText";

import type { BuildQuestionProps } from "./BuildQuestion.types";

// The first question of the quiz with the editor's own text field and
// matching: its text can be typed over, and each answer's orientations can
// be added and taken off.
export const BuildQuestion = ({
  draft,
  groups,
  onChange,
}: BuildQuestionProps) => {
  const [question] = draft.questions;
  const lang = draft.languages.default;
  const total = draft.questions.length;

  return (
    <EditorDragAndDrop onDrop={doNothing}>
      <div className="flex h-full flex-col rounded-2xl border border-gi-dark-ash bg-white">
        <p className="px-4 pt-3 text-sm leading-4.5 font-bold text-gi-primary">
          <Trans>Pytanie 1 z {total}</Trans>
        </p>
        <QuestionTextField
          text={readText(question.copies, "text", lang, lang) ?? ""}
          isReadOnly={false}
          onChange={(text) =>
            onChange(
              setCopyValue(
                draft,
                { entity: "question", id: question.id },
                "text",
                lang,
                text,
              ),
            )
          }
          onFocus={doNothing}
        />
        <div className="flex grow flex-col px-2 pb-2 md:px-4 md:pb-4 *:grow *:*:grow">
          <AnswerMatching
            questionId={question.id}
            answers={toMatchingAnswers(
              question,
              toOrientationMap(groups),
              lang,
            )}
            groups={groups}
            onChange={(answerId, ids) =>
              onChange(setAnswerEffects(draft, question.id, answerId, ids))
            }
          />
        </div>
      </div>
    </EditorDragAndDrop>
  );
};
