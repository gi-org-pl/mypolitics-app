import { useLingui } from "@lingui/react/macro";

import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { isNumber } from "@/utils/number/isNumber";

import type { ClosestRowProps } from "./ClosestRow.types";

// One orientation of the closest results: its mark and its name, and under
// the name everyone who is closest to it, each with how close. The people
// whose header names no orientation are a row of their own, under a grey
// mark.
export const ClosestRow = ({ group }: ClosestRowProps) => {
  const { t } = useLingui();
  const { orientation, people } = group;
  const name = orientation ? (orientation.name ?? "") : t`Brak dopasowania`;

  return (
    <li className="flex min-w-0 items-center gap-3">
      <OrientationAvatar
        imageUrl={orientation?.imageUrl}
        avatar={orientation?.avatar}
        color={orientation?.color}
        size="large"
      />
      <div className="flex min-w-0 grow flex-col gap-1.5">
        <p
          data-testid="closest-row-name"
          className={`text-base leading-5 font-bold wrap-break-word ${orientation ? "text-gi-primary" : "text-gi-primary/50"}`}
        >
          {name}
        </p>
        <ul aria-label={name} className="flex flex-wrap gap-x-3 gap-y-1.5">
          {people.map(({ person, value }) => (
            <li
              key={person.id}
              className="flex items-center gap-1.5 text-sm leading-4 font-bold text-gi-light-primary"
            >
              <PersonAvatar person={person} size="list" />
              {isNumber(value) && <span>{value}%</span>}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};
