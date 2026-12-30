import { ANSWER_KIND_ICONS } from "@/constants/answer-step-icons";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { SURVEY_ANSWER_KINDS } from "@/constants/survey";

import type { PressAnswer, ScaleStop } from "../AnswerScale.types";

interface PressableStopsProps {
  stops: ScaleStop[];
  onAnswer: PressAnswer;
}

// The stops of a scale as answers to press: the round mark of each answer on
// the line, as the questionnaire shows it, over its words. The whole column
// is pressed. The words stand one under another: a long one fills its column,
// so there is a gap only because the ones beside it are short. A stop the
// question has no answer for leaves its place empty. The stop somebody stands
// on is the answer already given, and is drawn pressed.
export const PressableStops = ({ stops, onAnswer }: PressableStopsProps) => {
  const isAnswered = stops.some(({ people }) => people.length > 0);

  return (
    <div className="relative left-1/2 grid w-[clamp(100%,18.5rem,100%+2.5rem)] -translate-x-1/2 grid-cols-4">
      <span
        aria-hidden="true"
        className="absolute inset-x-[12.5%] top-[21px] h-0.5 bg-gi-dark-ash"
      />
      {stops.map(({ position, answer, people }) =>
        answer ? (
          <button
            key={position}
            type="button"
            aria-pressed={isAnswered ? people.length > 0 : undefined}
            onClick={(event) => onAnswer(position, event.currentTarget)}
            className={`group relative flex min-w-0 cursor-pointer flex-col items-center gap-1 rounded-lg pb-1 ${FOCUS_CLASS_NAME}`}
          >
            <span
              aria-hidden="true"
              className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-gi-dark-ash bg-white group-hover:bg-gi-ash group-active:bg-gi-dark-ash group-aria-pressed:border-2 group-aria-pressed:border-gi-primary ${TINT_CLASS_NAME}`}
            >
              <img
                src={ANSWER_KIND_ICONS[SURVEY_ANSWER_KINDS[position]]}
                alt=""
                className="size-6"
              />
            </span>
            <span className="w-min text-center text-xs leading-4 text-gi-primary group-aria-pressed:font-bold max-[350px]:tracking-tighter">
              {answer.text}
            </span>
          </button>
        ) : (
          <span key={position} />
        ),
      )}
    </div>
  );
};
