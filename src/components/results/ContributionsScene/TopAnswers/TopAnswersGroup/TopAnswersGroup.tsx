import { Plural } from "@lingui/react/macro";

import { toHeading } from "../utils/toHeading";
import { TopAnswerCard } from "./TopAnswerCard/TopAnswerCard";
import type { TopAnswersGroupProps } from "./TopAnswersGroup.types";

// The answers that moved the taker most along one axis, under the axis's
// name, each with the number its category has on the map, and how many more
// answers moved them as much as the last one shown.
export const TopAnswersGroup = ({
  axis,
  name,
  top,
  arrows,
}: TopAnswersGroupProps) => (
  <div className="flex flex-col gap-2">
    <h4 className="text-xs leading-4 font-normal text-gi-dark-gray">
      {toHeading(name)}
    </h4>
    <ul className="flex flex-col gap-2">
      {top.answers.map((answer) => (
        <li key={answer.questionNumber}>
          <TopAnswerCard
            answer={answer}
            axis={axis}
            arrow={arrows.find(
              ({ categoryId, kind }) =>
                kind === "arrow" && categoryId === answer.categoryId,
            )}
          />
        </li>
      ))}
    </ul>
    {top.tiedCount > 0 && (
      <p className="text-xs leading-4 text-gi-dark-gray">
        <Plural
          value={top.tiedCount}
          one="i jeszcze # odpowiedź o tej samej sile"
          few="i jeszcze # odpowiedzi o tej samej sile"
          many="i jeszcze # odpowiedzi o tej samej sile"
          other="i jeszcze # odpowiedzi o tej samej sile"
        />
      </p>
    )}
  </div>
);
