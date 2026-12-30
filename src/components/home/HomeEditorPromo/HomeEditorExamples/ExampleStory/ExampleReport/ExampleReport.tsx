import { Trans } from "@lingui/react/macro";
import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { ExampleReportProps } from "./ExampleReport.types";
import { getGroupShares } from "./utils/getGroupShares";

// The report of the collected results, in the place the group stood in: a
// sheet with the size of every group and what it is. The foundation prepares
// it for the author of a quiz on request; the app does not make it by itself,
// and the line says so. The text is there for assistive technology from the
// start.
export const ExampleReport = ({
  orientations,
  people,
  isShown,
}: ExampleReportProps) => (
  <div
    className={`flex min-h-(--foot) min-w-0 flex-col justify-center gap-2 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none md:gap-4 md:rounded-2xl md:bg-gi-ash md:p-5 ${isShown ? "" : "translate-y-2 opacity-0"}`}
  >
    <span
      aria-hidden="true"
      className="flex gap-1 md:flex-1 md:flex-col md:justify-center md:gap-3"
    >
      {getGroupShares(orientations, people).map(
        ({ orientation, count, share }) => (
          <span
            key={orientation.id}
            className="flex items-center gap-2.5 not-md:grow-(--count)"
            style={
              {
                "--side": orientation.color,
                "--count": count,
                "--share": `${share}%`,
              } as CSSProperties
            }
          >
            <span className="flex not-md:hidden">
              <OrientationAvatar
                color={orientation.color}
                avatar={orientation.avatar}
                imageUrl={orientation.imageUrl}
                size="regular"
              />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="text-sm leading-4 font-bold text-gi-primary not-md:hidden">
                {orientation.name}
              </span>
              <span className="block h-3 rounded-full bg-(--side) md:w-(--share)" />
            </span>
          </span>
        ),
      )}
    </span>
    <p className="text-base leading-5 text-pretty text-gi-primary">
      <Trans>
        <strong>Raport z zebranych wyników</strong> przygotujemy na życzenie.
      </Trans>
    </p>
  </div>
);
