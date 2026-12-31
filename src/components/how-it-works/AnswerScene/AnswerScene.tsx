import { Trans } from "@lingui/react/macro";
import { useId, useRef, useState } from "react";

import { PointThrow } from "@/components/results/PointThrow/PointThrow";
import type { Toss } from "@/components/results/PointThrow/PointThrow.types";
import type { SurveyPossibleAnswer } from "@/types/survey";
import { getHolidayResult } from "@/utils/how-it-works/getHolidayResult";
import { getHolidaySides } from "@/utils/how-it-works/getHolidaySides";

import { HolidayQuestionnaire } from "../HolidayQuestionnaire/HolidayQuestionnaire";
import { HowItWorksScene } from "../HowItWorksScene/HowItWorksScene";
import type { AnswerSceneProps } from "./AnswerScene.types";
import { ScoreTray } from "./ScoreTray/ScoreTray";

// The example quiz, answered on the card of the questionnaire. The points of
// an answer fly to the orientation it counts for and fill its places.
export const AnswerScene = ({
  quiz,
  answers,
  onAnswer,
  onRestart,
}: AnswerSceneProps) => {
  const headingId = useId();
  const traysRef = useRef(new Map<string, HTMLElement | null>());
  const [toss, setToss] = useState<Toss | null>(null);
  const sides = getHolidaySides(getHolidayResult(quiz, answers));

  const throwPoints = (
    { weight, orientationIds: [sideId] }: SurveyPossibleAnswer,
    from: Element,
  ) =>
    setToss((last) => ({
      id: (last?.id ?? 0) + 1,
      from,
      count: weight,
      targets: [
        {
          to: traysRef.current.get(sideId) ?? null,
          color: quiz.orientations.find(({ id }) => id === sideId)?.color,
        },
      ],
    }));

  return (
    <div className="relative">
      <HowItWorksScene
        headingId={headingId}
        title={<Trans>Odpowiedź daje punkty</Trans>}
        sentence={
          <Trans>
            „Zdecydowanie” daje określonej orientacji/orientacjom 2 punkty, a
            „częściowo” 1 punkt.
          </Trans>
        }
        control={
          <ul className="grid grid-cols-2 gap-2 md:gap-3">
            {sides.map((entry) => (
              <ScoreTray
                key={entry.orientation.id}
                entry={entry}
                slotsRef={(element) => {
                  traysRef.current.set(entry.orientation.id, element);
                }}
              />
            ))}
          </ul>
        }
      >
        <HolidayQuestionnaire
          quiz={quiz}
          answers={answers}
          onPress={throwPoints}
          onAnswer={onAnswer}
          onRestart={onRestart}
        />
      </HowItWorksScene>
      <PointThrow toss={toss} />
    </div>
  );
};
