import { useLingui } from "@lingui/react/macro";

import type { AnswerScaleProps } from "./AnswerScale.types";
import { PressableStops } from "./PressableStops/PressableStops";
import { ScaleChip } from "./ScaleChip/ScaleChip";
import { ScaleStops } from "./ScaleStops/ScaleStops";
import { isOnScale } from "./utils/isOnScale";
import { toScaleDrawing } from "./utils/toScaleDrawing";

// Everyone's answers to a question, without opening its row: on the four
// stops of the scale of an agree-or-disagree question - each person's icon
// above their answer, the gap to the nearest other answer in red, a band
// over an orientation's several answers - and as chips for any other
// question - or one where someone chose an answer that is not a stop of the
// scale - one chip per answer with the icons of who chose it. A screen
// reader hears each person's answer in words instead. With `onAnswer` the
// stops are pressed to answer, and then they are its only words.
export const AnswerScale = ({
  question,
  answers,
  people,
  onAnswer,
}: AnswerScaleProps) => {
  const { t } = useLingui();
  const chips = [
    ...new Map(answers.flat().map((answer) => [answer.id, answer])).values(),
  ];

  if (onAnswer && isOnScale(question, answers)) {
    return (
      <PressableStops
        stops={toScaleDrawing(question, answers).stops}
        onAnswer={onAnswer}
      />
    );
  }

  return (
    <div className="min-w-0">
      <p className="sr-only" data-testid="answer-words">
        {people.map((person, index) => (
          <span key={person.id}>
            {person.name}:{" "}
            {(answers[index]?.length ?? 0) > 0
              ? answers[index].map(({ text }) => text).join(", ")
              : t`brak odpowiedzi`}
            .{" "}
          </span>
        ))}
      </p>
      <div aria-hidden="true" data-testid="answer-scale">
        {isOnScale(question, answers) ? (
          <ScaleStops
            drawing={toScaleDrawing(question, answers)}
            people={people}
          />
        ) : (
          <ul className="flex flex-wrap gap-1.5">
            {chips.map((answer) => (
              <ScaleChip
                key={answer.id}
                text={answer.text}
                people={people.filter((_, index) =>
                  answers[index]?.some(({ id }) => id === answer.id),
                )}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
