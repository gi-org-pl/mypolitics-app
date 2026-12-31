import { useEffect, useRef, useState } from "react";
import { AnimatedHeight } from "@/components/shared/AnimatedHeight/AnimatedHeight";
import { SurveySaturatedProgressBar } from "@/components/survey/SurveySaturatedProgressBar/SurveySaturatedProgressBar";
import { HolidayAnswerList } from "./HolidayAnswerList/HolidayAnswerList";
import { HolidayQuestion } from "./HolidayQuestion/HolidayQuestion";
import type { HolidayQuestionnaireProps } from "./HolidayQuestionnaire.types";

// The example quiz on the card of the questionnaire: one question after
// another, then the list of the answers, where each can be changed.
export const HolidayQuestionnaire = ({
  quiz: { questions, orientations },
  answers,
  onPress,
  onAnswer,
  onRestart,
}: HolidayQuestionnaireProps) => {
  const [reopenedId, setReopenedId] = useState<string>();
  const contentRef = useRef<HTMLDivElement>(null);
  const question =
    questions.find(({ id }) => id === reopenedId) ??
    questions.find(({ id }) => answers[id] === undefined);
  const isList = question === undefined;
  const wasListRef = useRef(isList);

  // The pressed button is gone with the question or the list it was in.
  useEffect(() => {
    if (wasListRef.current === isList) return;

    wasListRef.current = isList;
    contentRef.current?.focus({ preventScroll: true });
  }, [isList]);

  return (
    <div className="@container flex w-full flex-col gap-3">
      <SurveySaturatedProgressBar
        value={questions.filter(({ id }) => answers[id] !== undefined).length}
        maxValue={questions.length}
      />
      <div className="w-full overflow-x-clip rounded-4xl bg-gi-ash p-3 @xs:p-4 @sm:p-6">
        <AnimatedHeight>
          <div ref={contentRef} tabIndex={-1} className="outline-none">
            {question ? (
              <HolidayQuestion
                question={question}
                step={answers[question.id]}
                onPress={onPress}
                onAnswer={(step) => {
                  setReopenedId(undefined);
                  onAnswer(question.id, step);
                }}
              />
            ) : (
              <HolidayAnswerList
                questions={questions}
                orientations={orientations}
                answers={answers}
                onOpen={setReopenedId}
                onRestart={onRestart}
              />
            )}
          </div>
        </AnimatedHeight>
      </div>
    </div>
  );
};
