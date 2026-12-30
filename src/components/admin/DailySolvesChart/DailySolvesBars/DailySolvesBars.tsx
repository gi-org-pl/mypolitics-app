import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";
import type { PointerEvent } from "react";

import type { DailySolvesBarsProps } from "./DailySolvesBars.types";
import { getPointedDay } from "./utils/getPointedDay";

// A bar for each day, with the highest count and three of the dates written
// out. A pointer reads the day it is over; a keyboard and a screen reader go
// through the days with the slider that lies over the bars.
export const DailySolvesBars = ({
  counts,
  pointed,
  toDay,
  onPoint,
}: DailySolvesBarsProps) => {
  const { t, i18n } = useLingui();
  const lastDay = counts.length - 1;
  const highest = Math.max(...counts);
  const highestDay = toDay(counts.indexOf(highest));
  const value = pointed ?? lastDay;
  const count = counts[value];
  const solves = t({
    message: plural(count, {
      one: "# rozwiązanie",
      few: "# rozwiązania",
      many: "# rozwiązań",
      other: "# rozwiązania",
    }),
  });
  const point = ({ clientX, currentTarget }: PointerEvent) =>
    onPoint(
      getPointedDay(
        clientX,
        currentTarget.getBoundingClientRect(),
        counts.length,
      ),
    );

  return (
    <div className="flex flex-col text-xs leading-4 text-gi-dark-gray">
      <span className="border-b border-gi-primary/15 pb-1 tabular-nums">
        <span className="sr-only">{t`Najwięcej, ${highestDay}:`} </span>
        {i18n.number(highest)}
      </span>
      <div
        className="relative flex h-40 touch-pan-y items-end rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-gi-primary md:h-52"
        onPointerDown={point}
        onPointerMove={point}
        onPointerLeave={({ pointerType }) => {
          if (pointerType === "mouse") onPoint(undefined);
        }}
      >
        <input
          type="range"
          aria-label={t`Dzień`}
          aria-valuetext={`${toDay(value)}, ${solves}`}
          min={0}
          max={lastDay}
          value={value}
          onChange={({ target }) => onPoint(Number(target.value))}
          onFocus={() => onPoint(value)}
          onBlur={() => onPoint(undefined)}
          className="pointer-events-none absolute inset-0 size-full opacity-0"
        />
        {counts.map((dayCount, index) => (
          <span
            key={index}
            className="flex h-full min-w-0 flex-1 items-end pr-px"
          >
            <span
              data-count={dayCount}
              className={`w-full rounded-t-[2px] forced-colors:bg-[CanvasText] ${pointed === index ? "bg-gi-primary" : "bg-mp-blue"}`}
              style={{
                height: highest ? `${(dayCount / highest) * 100}%` : 0,
                minHeight: dayCount > 0 ? 2 : 0,
              }}
            />
          </span>
        ))}
      </div>
      <div className="flex justify-between border-t border-gi-primary/15 pt-2">
        {[0, Math.floor(lastDay / 2), lastDay].map((index) => (
          <span key={index}>{toDay(index)}</span>
        ))}
      </div>
    </div>
  );
};
