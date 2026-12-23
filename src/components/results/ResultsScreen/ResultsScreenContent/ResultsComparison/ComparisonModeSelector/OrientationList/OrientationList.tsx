import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { SearchField } from "@/components/shared/SearchField/SearchField";
import { groupByOrientationType } from "@/utils/comparison/orientation/groupByOrientationType";
import { sortChoicesByScore } from "@/utils/comparison/orientation/sortChoicesByScore";
import { containsText } from "@/utils/text/containsText";
import { OrientationGroup } from "./OrientationGroup/OrientationGroup";
import type {
  OrientationListEntry,
  OrientationListProps,
} from "./OrientationList.types";

// The orientations a taker can compare with, as a list to pick one from, and
// a search field over it. The list is grouped by the types of orientation
// the quiz uses, in the order it first uses them, whatever the agreement,
// each group under the quiz's own name of it when there is one;
// with the choices given, each row says the agreement a comparison would
// give, the closest first within its group. The search narrows the list by
// name, ignoring letter case; it is kept only while the list is shown.
// Picking an orientation starts the comparison at once.
//
// A search that leaves nothing to list says so in a line, as the list of
// questions does, in place of an empty card. The line is a status that is
// always there, so it is read out when it gets its sentence.
export const OrientationList = ({
  orientations,
  choices,
  groupLabels,
  onPick,
}: OrientationListProps) => {
  const { t } = useLingui();
  const [search, setSearch] = useState("");
  const entries: OrientationListEntry[] =
    choices ?? orientations.map((orientation) => ({ orientation }));
  const listed = entries.filter(({ orientation }) =>
    containsText(orientation.name, search),
  );
  const groups = groupByOrientationType(listed).map(({ type, items }) => ({
    type,
    items: sortChoicesByScore(items),
  }));
  const isNothingFound = orientations.length > 0 && listed.length === 0;

  return (
    <div className="flex w-full min-w-0 flex-col gap-2 rounded-2xl border border-gi-ash p-3">
      <SearchField
        label={t`Szukaj po nazwie`}
        value={search}
        onChange={setSearch}
      />
      <p
        role="status"
        className="text-base leading-[1.2] wrap-break-word text-gi-primary empty:hidden"
      >
        {isNothingFound ? t`Nic nie pasuje do wyszukiwania.` : null}
      </p>
      {groups.map(({ type, items }) => (
        <OrientationGroup
          key={type}
          type={type}
          label={groupLabels?.[type]}
          entries={items}
          isSearching={search.trim() !== ""}
          onPick={onPick}
        />
      ))}
    </div>
  );
};
