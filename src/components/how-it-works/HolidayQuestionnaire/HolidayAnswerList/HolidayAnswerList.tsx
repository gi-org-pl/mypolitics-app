import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";

import { QUIET_BUTTON_CLASS_NAME } from "@/constants/button";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { getHolidayAnswer } from "@/utils/how-it-works/getHolidayAnswer";

import { HolidayAnswerRow } from "../HolidayAnswerRow/HolidayAnswerRow";
import type { HolidayAnswerListProps } from "./HolidayAnswerList.types";

// Every answer of the reader with the points it gave.
export const HolidayAnswerList = ({
  questions,
  orientations,
  answers,
  onOpen,
  onRestart,
}: HolidayAnswerListProps) => (
  <div className={`flex w-full flex-col gap-4 ${FADE_IN_CLASS_NAME}`}>
    <ul className="flex flex-col gap-2">
      {questions.map((question) => {
        const answer = getHolidayAnswer(question, answers);

        return (
          <li key={question.id}>
            <HolidayAnswerRow
              text={question.text}
              answer={answer}
              side={orientations.find(
                ({ id }) => id === answer?.orientationIds[0],
              )}
              onOpen={() => onOpen(question.id)}
            />
          </li>
        );
      })}
    </ul>
    <Button
      type="ghost"
      variant="primary"
      onClick={onRestart}
      className={`${QUIET_BUTTON_CLASS_NAME} self-center text-gi-dark-gray`}
    >
      <Trans>Od nowa</Trans>
    </Button>
  </div>
);
