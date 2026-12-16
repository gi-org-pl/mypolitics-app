import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import {
  ORIENTATION_GROUP_PREVIEW,
  ORIENTATION_TYPE_LABELS,
} from "@/constants/comparison";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { OrientationListItem } from "../OrientationListItem/OrientationListItem";
import type { OrientationGroupProps } from "./OrientationGroup.types";

// The orientations of one type, under the quiz's own name of the group or
// else the name of the type: the first few, and "Pokaż wszystkie (N)" for
// the rest. A search lists every match.
export const OrientationGroup = ({
  type,
  label: ownLabel,
  entries,
  isSearching,
  onPick,
}: OrientationGroupProps) => {
  const { i18n, t } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const isCut =
    !isSearching && !isOpen && entries.length > ORIENTATION_GROUP_PREVIEW;
  const shown = isCut ? entries.slice(0, ORIENTATION_GROUP_PREVIEW) : entries;
  const label = ownLabel ?? i18n._(ORIENTATION_TYPE_LABELS[type]);

  return (
    <section aria-label={label} className="flex min-w-0 flex-col gap-2">
      <h3 className="text-sm leading-4 font-bold text-gi-light-primary">
        {label}
      </h3>
      <ul className="flex min-w-0 flex-col gap-2">
        {shown.map(({ orientation, score, coverage }) => (
          <li key={orientation.id} className="flex min-w-0">
            <OrientationListItem
              orientation={orientation}
              score={score}
              coverage={coverage}
              onPick={onPick}
            />
          </li>
        ))}
      </ul>
      {isCut && (
        <button
          type="button"
          className={`self-center cursor-pointer rounded-full text-base leading-5 font-bold text-gi-primary underline-offset-2 hover:underline ${FOCUS_CLASS_NAME}`}
          onClick={() => setIsOpen(true)}
        >
          {t`Pokaż wszystkie (${entries.length})`}
        </button>
      )}
    </section>
  );
};
