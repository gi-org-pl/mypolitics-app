import { getHolidayAnswer } from "@/utils/how-it-works/getHolidayAnswer";

import type { CompassQuestionProps } from "./CompassQuestion.types";
import { QuestionStops } from "./QuestionStops/QuestionStops";

// A question of the example quiz with its answer marked on the scale, where
// another one can be pressed.
export const CompassQuestion = ({
  question,
  answers,
  onChange,
}: CompassQuestionProps) => (
  <div
    role="group"
    aria-label={question.text}
    className="flex min-w-0 flex-col gap-2.5 text-gi-primary"
  >
    <p className="text-center text-base leading-5 font-bold wrap-break-word">
      {question.text}
    </p>
    <QuestionStops
      possibleAnswers={question.possibleAnswers}
      given={getHolidayAnswer(question, answers)}
      onAnswer={onChange}
    />
  </div>
);
