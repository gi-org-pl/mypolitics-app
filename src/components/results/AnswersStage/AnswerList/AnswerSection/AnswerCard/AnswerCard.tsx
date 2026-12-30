import { Trans } from "@lingui/react/macro";

import {
  ANSWER_KIND_ICONS,
  CUSTOM_ANSWER_ICON,
} from "@/constants/answer-step-icons";
import type { AnswerItem } from "@/types/module-scene";

import { EffectArrow } from "./EffectArrow/EffectArrow";

interface AnswerCardProps {
  item: AnswerItem;
  isQuiet?: boolean; // drawn as an outline alone. Default false
}

// One answer: the thesis, what was answered, marked as in the questionnaire,
// and what it gave, in words. The points of the answer start their way at
// those words.
export const AnswerCard = ({
  item: { id, thesis, answer, kind, effect, effectAngle, note },
  isQuiet = false,
}: AnswerCardProps) => (
  <div
    data-quiet={isQuiet}
    className={`flex flex-col gap-2 rounded-xl border border-gi-ash p-3 text-xs leading-4 text-gi-primary ${isQuiet ? "" : "bg-gi-ash"}`}
  >
    <p className="text-sm leading-5 wrap-break-word">{thesis}</p>
    <div className="flex items-center justify-between gap-2.5">
      {answer === undefined ? (
        <span className="text-gi-dark-gray">
          <Trans>Pominięte pytanie</Trans>
        </span>
      ) : (
        <span className="flex min-w-0 items-center gap-1.5 font-bold">
          <img
            src={kind ? ANSWER_KIND_ICONS[kind] : CUSTOM_ANSWER_ICON}
            alt=""
            className="size-5 shrink-0"
          />
          <span className="min-w-0 wrap-break-word">{answer}</span>
        </span>
      )}
      {effect && (
        <span
          data-effect-of={id}
          className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2 py-0.5 font-bold"
        >
          {effectAngle !== undefined && <EffectArrow angle={effectAngle} />}
          {effect}
        </span>
      )}
    </div>
    {note && <p className="wrap-break-word text-gi-dark-gray">{note}</p>}
  </div>
);
