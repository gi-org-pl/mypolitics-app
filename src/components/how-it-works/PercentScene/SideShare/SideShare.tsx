import { Trans } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";

import type { SideShareProps } from "./SideShare.types";

// A side with its points. As points they are places side by side, as many as
// the side can get; as a percent the same places close up into a bar.
export const SideShare = ({
  entry: { orientation, points, maximum, value },
  longest,
  isPercent,
}: SideShareProps) => (
  <li className="flex min-w-0 flex-col gap-2">
    <span className="flex min-w-0 items-center gap-2 text-base leading-5 font-bold">
      <OrientationAvatar
        color={orientation.color}
        avatar={orientation.avatar}
        size="pill"
      />
      <span className="min-w-0 grow wrap-break-word">{orientation.name}</span>
      <span
        key={String(isPercent)}
        className={`shrink-0 text-lg tabular-nums ${FADE_IN_CLASS_NAME}`}
      >
        {isPercent ? (
          `${Math.round(value)}%`
        ) : (
          <Trans>
            {points} z {maximum}
          </Trans>
        )}
      </span>
    </span>
    <span
      aria-hidden="true"
      data-testid="side-share-bar"
      data-percent={isPercent}
      className="flex h-6 gap-1.5 overflow-hidden rounded-full transition-[width,gap] duration-800 ease-in-out data-[percent=true]:gap-0 motion-reduce:transition-none"
      style={{ width: `${isPercent ? 100 : (maximum / longest) * 100}%` }}
    >
      {[...Array(maximum).keys()].map((slot) => (
        <span
          key={slot}
          data-percent={isPercent}
          className="min-w-0 flex-1 rounded-full bg-white transition-[border-radius,background-color] duration-800 ease-in-out data-[percent=true]:rounded-none motion-reduce:transition-none"
          style={
            slot < points ? { backgroundColor: orientation.color } : undefined
          }
        />
      ))}
    </span>
  </li>
);
