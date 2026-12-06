import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { InsightOrientationRowProps } from "./InsightOrientationRow.types";

// One orientation of a card: its mark and name, and the values - of each of
// two people, or the range of a group, lowest to highest.
export const InsightOrientationRow = ({
  insight,
  people,
}: InsightOrientationRowProps) => {
  const { t } = useLingui();
  const { orientation, values } = insight;
  const isGroup = values.length > 2;
  const [first, second] = values;
  const lowest = Math.min(...values);
  const highest = Math.max(...values);

  return (
    <li className="flex min-w-0 items-center gap-2 text-base leading-5 font-bold text-gi-primary">
      <OrientationAvatar
        imageUrl={orientation.imageUrl}
        color={orientation.color}
      />
      <span className="min-w-0 flex-1 wrap-break-word">{orientation.name}</span>
      {isGroup ? (
        <span className="shrink-0">{t`${lowest}-${highest}%`}</span>
      ) : (
        <span className="flex shrink-0 gap-3">
          <span>
            <span className="sr-only">{people[0].name}: </span>
            {first}%
          </span>
          <span className="text-gi-light-primary">
            <span className="sr-only">{people[1]?.name}: </span>
            {second}%
          </span>
        </span>
      )}
    </li>
  );
};
