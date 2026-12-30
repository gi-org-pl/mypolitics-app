import { Trans } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { ScoreTrayProps } from "./ScoreTray.types";

// A side with a round place for every point it can get, the ones it has
// filled in its colour. A place is filled when the point has landed.
export const ScoreTray = ({
  entry: { orientation, points, maximum },
  slotsRef,
}: ScoreTrayProps) => (
  <li className="flex min-w-0 flex-col gap-3 rounded-3xl bg-gi-ash p-3 text-gi-primary md:p-4">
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
    <span className="sr-only">
      <Trans>
        Punkty: {points} z {maximum}
      </Trans>
    </span>
    <span
      ref={slotsRef}
      aria-hidden="true"
      className="flex w-fit gap-1 md:gap-1.5"
    >
      {[...Array(maximum).keys()].map((slot) => (
        <span
          key={slot}
          data-filled={slot < points}
          className="size-4 rounded-full border border-gi-primary/25 bg-white transition-[background-color,border-color,scale] duration-200 ease-out data-[filled=true]:scale-110 data-[filled=true]:border-transparent data-[filled=true]:bg-(--slot-color) data-[filled=true]:delay-150 motion-reduce:transition-none md:size-5 forced-colors:data-[filled=true]:bg-[CanvasText]"
          style={{ "--slot-color": orientation.color } as React.CSSProperties}
        />
      ))}
    </span>
  </li>
);
