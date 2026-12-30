import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import { BuildPiece } from "../BuildPiece/BuildPiece";
import type { BuildBandProps } from "./BuildBand.types";

const POP_DELAY_MS = 70;

// The top of the quiz: its title and the pictures of its possible results on
// the picture the app generates from their colours.
export const BuildBand = ({
  slug,
  title,
  orientations,
  count,
  isByHand,
  onAdd,
}: BuildBandProps) => {
  const { t } = useLingui();
  const colors = useMemo(
    () => orientations.map(({ color }) => color),
    [orientations],
  );
  const hasTitle = count > 0;
  const hasOrientations = count > 1;

  return (
    <div
      className={`relative grid gap-3 p-4 transition-colors duration-500 motion-reduce:transition-none md:grid-cols-[minmax(0,1fr)_auto] md:gap-6 md:p-6 ${hasTitle ? "text-white" : "text-gi-primary"}`}
    >
      <div
        className={`absolute inset-0 overflow-hidden rounded-t-3xl transition-opacity duration-500 motion-reduce:transition-none ${hasTitle ? "" : "opacity-0"}`}
      >
        <QuizBackground slug={slug} colors={colors} mode="dark" />
      </div>
      <BuildPiece
        label={t`Tytuł`}
        isBuilt={hasTitle}
        isNext={isByHand && count === 0}
        isNamed={isByHand}
        onAdd={onAdd}
      >
        <p className="flex h-full min-h-14 items-center font-(family-name:--font-family-poppins) text-[22px] leading-7 font-bold md:min-h-16 md:text-[28px] md:leading-9">
          {title}
        </p>
      </BuildPiece>
      <BuildPiece
        label={t`Możliwe wyniki`}
        isBuilt={hasOrientations}
        isNext={isByHand && count === 1}
        isNamed={isByHand}
        onAdd={onAdd}
      >
        <ul className="flex h-full items-center gap-2 md:gap-2.5">
          {orientations.map(({ id, name, color, avatar, imageUrl }, index) => (
            <li
              key={id}
              className={`flex aspect-square w-14 min-w-0 transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none md:w-16 ${hasOrientations ? "" : "scale-50 opacity-0"}`}
              style={{ transitionDelay: `${index * POP_DELAY_MS}ms` }}
            >
              <OrientationAvatar
                color={color}
                avatar={avatar}
                imageUrl={imageUrl}
                size="fill"
              />
              <span className="sr-only">{name}</span>
            </li>
          ))}
        </ul>
      </BuildPiece>
    </div>
  );
};
