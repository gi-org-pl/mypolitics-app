import { useLingui } from "@lingui/react/macro";

import type { SolveCountTilesProps } from "./SolveCountTiles.types";

// How many times a quiz, or all of them, was solved: ever, when that is
// known, and lately.
export const SolveCountTiles = ({
  counts: { total, month, week, day },
}: SolveCountTilesProps) => {
  const { t, i18n } = useLingui();
  const tiles = [
    ...(total === undefined ? [] : [{ label: t`Rozwiązania`, count: total }]),
    { label: t`30 dni`, count: month },
    { label: t`7 dni`, count: week },
    { label: t`24 h`, count: day },
  ];

  return (
    <dl
      className={`grid gap-2 md:gap-3 ${tiles.length > 3 ? "grid-cols-2 md:grid-cols-4" : "grid-cols-3"}`}
    >
      {tiles.map(({ label, count }) => (
        <div
          key={label}
          className="flex min-w-0 flex-col-reverse justify-end gap-1 rounded-[20px] bg-gi-ash p-4"
        >
          <dt className="text-sm leading-4.5 font-medium text-gi-dark-gray">
            {label}
          </dt>
          <dd className="font-(family-name:--font-family-poppins) text-2xl leading-8 font-bold tabular-nums">
            {i18n.number(count)}
          </dd>
        </div>
      ))}
    </dl>
  );
};
