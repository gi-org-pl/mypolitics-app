import type { Ref } from "react";
import { RingBurst } from "@/components/results/RingBurst/RingBurst";
import { NoMatchMark } from "@/components/shared/NoMatchMark/NoMatchMark";
import { ResultRing } from "@/components/shared/ResultRing/ResultRing";
import type { Orientation } from "@/types/orientation";
import { getMatchBand } from "@/utils/results/getMatchBand";
import { PortraitLayer } from "../PortraitLayer/PortraitLayer";

interface MatchPortraitProps {
  ref: Ref<HTMLDivElement>;
  orientation: Orientation;
  value: number;
  isNamed: boolean;
}

// The mark of the result header, large: the question mark of no match, and
// the character in the ring of its percent. One takes the place of the other
// with a jump, as the result does at that percent.
export const MatchPortrait = ({
  ref,
  orientation: { imageUrl, avatar, color },
  value,
  isNamed,
}: MatchPortraitProps) => {
  const band = getMatchBand(value);

  return (
    <div
      ref={ref}
      data-testid="match-portrait"
      data-band={band}
      className="relative size-[130px] shrink-0 md:size-[208px]"
    >
      <PortraitLayer isShown={!isNamed}>
        <NoMatchMark />
      </PortraitLayer>
      <PortraitLayer isShown={isNamed}>
        <ResultRing
          confidence={value}
          band={band}
          imageUrl={imageUrl}
          avatar={avatar}
          color={color}
        />
      </PortraitLayer>
      {band === "match" && <RingBurst />}
    </div>
  );
};
