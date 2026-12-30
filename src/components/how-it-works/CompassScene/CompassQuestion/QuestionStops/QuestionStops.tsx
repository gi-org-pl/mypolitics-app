import { ANSWER_KIND_ICONS } from "@/constants/answer-step-icons";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";

import type { QuestionStopsProps } from "./QuestionStops.types";

// The scale of a question as answers to press: the round mark of each answer
// on the line, as the questionnaire shows it, over its words. The whole
// column is pressed, and the answer already given is drawn pressed.
export const QuestionStops = ({
  possibleAnswers,
  given,
  onAnswer,
}: QuestionStopsProps) => (
  <div className="relative left-1/2 grid w-[clamp(100%,18.5rem,100%+2.5rem)] -translate-x-1/2 grid-cols-4">
    <span
      aria-hidden="true"
      className="absolute inset-x-[12.5%] top-[21px] h-0.5 bg-gi-dark-ash"
    />
    {possibleAnswers.map(
      ({ id, step, text }) =>
        step && (
          <button
            key={id}
            type="button"
            aria-pressed={id === given?.id}
            onClick={() => onAnswer(step)}
            className={`group relative flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-lg pb-1 ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden="true"
              className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-gi-dark-ash bg-white group-hover:bg-gi-ash group-active:bg-gi-dark-ash group-aria-pressed:border-2 group-aria-pressed:border-gi-primary ${TINT_CLASS_NAME}`}
            >
              <img src={ANSWER_KIND_ICONS[step]} alt="" className="size-6" />
            </span>
            <span className="w-min text-center text-xs leading-4 text-gi-primary group-aria-pressed:font-bold max-[350px]:tracking-tighter">
              {text}
            </span>
          </button>
        ),
    )}
  </div>
);
