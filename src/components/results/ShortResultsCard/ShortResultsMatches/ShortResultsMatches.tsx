import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { ResultEntry } from "@/types/results";
import { isNumber } from "@/utils/number/isNumber";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { ShortResultsBlock } from "../ShortResultsBlock/ShortResultsBlock";

interface ShortResultsMatchesProps {
  matches: ResultEntry[];
  zoom: number;
  isStacked: boolean;
}

// The closest matches side by side, the first one on the left, or one under
// another where they are most of the card. One without a value is its mark
// beside the name, as in the full result.
export const ShortResultsMatches = ({
  matches,
  zoom,
  isStacked,
}: ShortResultsMatchesProps) => (
  <ShortResultsBlock
    testId="short-results-matches"
    className={`grid ${isStacked ? "gap-3" : "auto-cols-fr grid-flow-col gap-6"}`}
    zoom={zoom}
  >
    {matches.map((match) => {
      const { id, name, imageUrl, avatar, color } = match.orientation;
      const hasBar = isNumber(match.value);

      return (
        <div
          key={id}
          className={`flex min-w-0 ${hasBar ? "flex-col justify-end gap-1" : "items-center gap-2"}`}
        >
          {!hasBar && (
            <OrientationAvatar
              imageUrl={imageUrl}
              avatar={avatar}
              color={color}
              size="regular"
            />
          )}
          <p className="min-w-0 text-base leading-5 font-bold wrap-break-word">
            {toSingleLine(name)}
          </p>
          {hasBar && (
            <UniversalAxis start={match} marker={false} hasDetails={false} />
          )}
        </div>
      );
    })}
  </ShortResultsBlock>
);
