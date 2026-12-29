import { useLingui } from "@lingui/react/macro";
import type { Ref } from "react";

import { RingBurst } from "@/components/results/RingBurst/RingBurst";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { SAMPLE_ANSWER_MAX_POINTS } from "@/constants/module-scene";
import type { Orientation } from "@/types/orientation";

import { getPartCentre } from "../utils/getPartCentre";
import { RingPart } from "./RingPart/RingPart";

interface TraitRingProps {
  orientation: Orientation;
  points: readonly number[];
  asked: number;
  isClosed: boolean;
  partsRef: Ref<HTMLDivElement>; // the element whose children lie on the parts, one on each
}

// The picture of a trait in a ring of as many parts as it has questions. The
// picture is grey while a part is short of its points.
export const TraitRing = ({
  orientation: { name, imageUrl, color, avatar },
  points,
  asked,
  isClosed,
  partsRef,
}: TraitRingProps) => {
  const { t } = useLingui();
  const count = points.length;
  const full = points.filter((value) => value === SAMPLE_ANSWER_MAX_POINTS);

  return (
    <div className="relative size-36 shrink-0 md:size-52">
      <div
        className={`absolute inset-[14%] transition-[scale,filter,opacity] duration-300 ease-[cubic-bezier(0.3,1.6,0.6,1)] motion-reduce:transition-none ${isClosed ? "" : "scale-90 opacity-40 grayscale"}`}
      >
        <OrientationAvatar
          imageUrl={imageUrl}
          color={color}
          avatar={avatar}
          size="fill"
        />
      </div>
      <svg
        role="img"
        aria-label={t`${name}: komplet punktów w ${full.length} z ${count} pytań`}
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
      >
        {points.map((value, place) => (
          <RingPart
            key={getPartCentre(place, count).left}
            place={place}
            count={count}
            share={value / SAMPLE_ANSWER_MAX_POINTS}
            isAsked={place === asked}
            color={color}
          />
        ))}
      </svg>
      <div ref={partsRef} aria-hidden="true" className="absolute inset-0">
        {points.map((_, place) => {
          const centre = getPartCentre(place, count);

          return <span key={centre.left} className="absolute" style={centre} />;
        })}
      </div>
      {isClosed && <RingBurst />}
    </div>
  );
};
