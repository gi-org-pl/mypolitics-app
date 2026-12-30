import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { ORIENTATION_TYPE_LABELS } from "@/constants/comparison";

import type { OrientationKindListProps } from "./OrientationKindList.types";

// The orientations of one type under its name, in the columns of the grid
// around it. A type with more than two takes the whole row.
export const OrientationKindList = ({
  type,
  orientations,
}: OrientationKindListProps) => {
  const { i18n } = useLingui();
  const nameId = useId();

  return (
    <div
      className={`col-span-2 grid grid-cols-subgrid gap-y-2 md:gap-y-3 ${orientations.length > 2 ? "md:col-span-4" : ""}`}
    >
      <h3 id={nameId} className="col-span-full text-base leading-5 font-bold">
        {i18n._(ORIENTATION_TYPE_LABELS[type])}
      </h3>
      <ul
        aria-labelledby={nameId}
        className="col-span-full grid grid-cols-subgrid gap-y-2 md:gap-y-3"
      >
        {orientations.map(({ id, name, color, avatar }) => (
          <li
            key={id}
            className="flex min-w-0 flex-col items-center gap-2 rounded-3xl bg-white p-3 text-center md:gap-3 md:py-5"
          >
            <OrientationAvatar color={color} avatar={avatar} size="band" />
            <span className="max-w-full text-base leading-5 wrap-break-word">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
