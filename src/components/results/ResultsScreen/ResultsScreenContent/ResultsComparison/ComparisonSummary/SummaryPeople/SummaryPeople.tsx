import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { ADD_PLACE_SIZE_CLASS_NAMES } from "./SummaryPeople.constants";
import type { SummaryPeopleProps } from "./SummaryPeople.types";

// The people of a comparison, overlapping, the taker first - and after them,
// while there is room for one more, the dashed place that adds a person,
// overlapping the last of them the same way: one more can join the group.
export const SummaryPeople = ({ people, size, onAdd }: SummaryPeopleProps) => {
  const { t } = useLingui();

  return (
    <div className="flex shrink-0 items-center">
      <ul className="flex items-center -space-x-3">
        {people.map((person) => (
          <li key={person.id} className="flex">
            <PersonAvatar person={person} size={size} />
          </li>
        ))}
      </ul>
      {onAdd && (
        <button
          type="button"
          aria-label={t`Dodaj osobę`}
          className={`-ml-3 flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-dashed border-gi-dark-ash bg-white text-gi-light-primary hover:bg-gi-ash-hover ${ADD_PLACE_SIZE_CLASS_NAMES[size]} ${FOCUS_CLASS_NAME}`}
          onClick={onAdd}
        >
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-3.5 mask-contain`}
            style={getIconMaskStyle(plusIcon)}
          />
        </button>
      )}
    </div>
  );
};
