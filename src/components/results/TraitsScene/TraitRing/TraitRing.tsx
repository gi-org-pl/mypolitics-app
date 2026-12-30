import type { Ref } from "react";

import { RingBurst } from "@/components/results/RingBurst/RingBurst";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import type { Orientation } from "@/types/orientation";

import { getPartCentre } from "../utils/getPartCentre";
import { RingPart } from "./RingPart/RingPart";

interface TraitRingProps {
  orientation: Orientation;
  shares: readonly number[]; // how full each part is, 0-1
  label: string; // what the ring shows, in words
  isClosed: boolean;
  partsRef: Ref<HTMLDivElement>; // the element whose children lie on the parts, one on each
}

// The picture of a trait in a ring of as many parts as it has questions. The
// picture is grey while a part is short of its points.
export const TraitRing = ({
  orientation: { imageUrl, color, avatar },
  shares,
  label,
  isClosed,
  partsRef,
}: TraitRingProps) => {
  const centres = shares.map((_, place) => getPartCentre(place, shares.length));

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
        aria-label={label}
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full"
      >
        {shares.map((share, place) => (
          <RingPart
            key={Object.values(centres[place]).join()}
            place={place}
            count={shares.length}
            share={share}
            color={color}
          />
        ))}
      </svg>
      <div ref={partsRef} aria-hidden="true" className="absolute inset-0">
        {centres.map((centre) => (
          <span
            key={Object.values(centre).join()}
            className="absolute"
            style={centre}
          />
        ))}
      </div>
      {isClosed && <RingBurst />}
    </div>
  );
};
