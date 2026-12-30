import { Plural, useLingui } from "@lingui/react/macro";
import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { ANSWER_KIND_ICONS } from "@/constants/answer-step-icons";

import type { WeightCardProps } from "./WeightCard.types";

// One answer in a topic with a disc for each of its points. The weight and
// the point it adds come in once the topic is important; the row keeps the
// room for them from the start.
export const WeightCard = ({
  topic: {
    name,
    weight,
    isImportant,
    question,
    answer,
    orientation,
    points,
    mostPoints,
  },
}: WeightCardProps) => {
  const { i18n } = useLingui();

  return (
    <li className="flex min-w-0 flex-col gap-4 rounded-3xl bg-white p-4 md:gap-6 md:p-5">
      <div className="flex min-h-8 items-center justify-between gap-2">
        <h3 className="min-w-0 text-lg leading-6 font-bold wrap-break-word">
          {name}
        </h3>
        {isImportant && (
          <span className="shrink-0 rounded-full bg-gi-primary px-3 py-1 text-base leading-6 font-bold text-white transition-[scale,opacity] duration-200 ease-out motion-reduce:transition-none starting:scale-50 starting:opacity-0">
            ×{i18n.number(weight, { maximumFractionDigits: 2 })}
          </span>
        )}
      </div>
      <p className="flex min-w-0 grow items-start gap-2 text-base leading-6">
        <img
          src={ANSWER_KIND_ICONS[answer.step ?? "custom"]}
          alt={answer.text}
          className="size-6 shrink-0"
        />
        <span className="min-w-0 wrap-break-word">{question}</span>
      </p>
      <div className="flex min-w-0 flex-col gap-3">
        <span className="flex min-w-0 items-center gap-2">
          <OrientationAvatar
            color={orientation.color}
            avatar={orientation.avatar}
            size="regular"
          />
          <span className="min-w-0 text-base leading-5 font-bold wrap-break-word">
            {orientation.name}
          </span>
        </span>
        <span className="flex items-center justify-between gap-2">
          <span aria-hidden="true" className="flex gap-1.5">
            {[...Array(Math.ceil(mostPoints)).keys()].map((point) => (
              <span
                key={point}
                data-given={point < points}
                className="size-6 scale-0 rounded-full bg-(--point-color) transition-[scale] duration-200 ease-out data-[given=true]:scale-100 motion-reduce:transition-none forced-colors:bg-[CanvasText]"
                style={{ "--point-color": orientation.color } as CSSProperties}
              />
            ))}
          </span>
          <span className="text-base leading-5">
            <Plural
              value={points}
              one="# punkt"
              few="# punkty"
              many="# punktów"
              other="# punktu"
            />
          </span>
        </span>
      </div>
    </li>
  );
};
