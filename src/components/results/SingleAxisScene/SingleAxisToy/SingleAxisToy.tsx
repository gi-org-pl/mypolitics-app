import type { Ref } from "react";

import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { ResultEntry } from "@/types/results";
import { hasOrientationTitle } from "@/utils/results/hasOrientationTitle";
import { isAxisEmphasised } from "@/utils/results/isAxisEmphasised";

import { AxisRider } from "../AxisRider/AxisRider";

interface SingleAxisToyProps {
  entry: ResultEntry;
  marker: number | false;
  riderRef: Ref<HTMLDivElement>;
}

// The module on the stage of its scene, as its card draws it: the title,
// which loses its colour below the reference line, and the bar. The quiet
// look of the card is too faint on the grey stage, so the title is plain on
// white there. On the end of the fill stands the one the bar is about.
export const SingleAxisToy = ({
  entry,
  marker,
  riderRef,
}: SingleAxisToyProps) => {
  const { orientation, value = 0 } = entry;
  const isEmphasised = isAxisEmphasised(entry, marker);

  return (
    <div className="mx-auto flex w-full max-w-md min-w-0 grow flex-col gap-3">
      <div className="h-8 min-w-0">
        {hasOrientationTitle(orientation) && (
          <div
            className={`rounded-lg empty:hidden ${isEmphasised ? "" : "bg-white"}`}
          >
            <OrientationChip
              name={orientation.name}
              imageUrl={orientation.imageUrl}
              color={orientation.color}
              avatar={orientation.avatar}
              look={isEmphasised ? "emphasised" : "neutral"}
            />
          </div>
        )}
      </div>
      <div className="mt-auto flex flex-col gap-2 pt-2">
        <AxisRider ref={riderRef} orientation={orientation} value={value} />
        <UniversalAxis start={entry} marker={marker} hasDetails={false} />
      </div>
    </div>
  );
};
