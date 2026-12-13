import { useLingui } from "@lingui/react/macro";

import { FilterChips } from "@/components/shared/FilterChips/FilterChips";
import { SearchField } from "@/components/shared/SearchField/SearchField";
import type { IconPickerProps } from "./IconPicker.types";
import { IconResults } from "./IconResults/IconResults";
import { IconSuggestions } from "./IconSuggestions/IconSuggestions";
import { useIconPickerView } from "./utils/useIconPickerView";

// The icon of an orientation, from the app's set: a search (Polish or
// English words), "Wszystkie" and the groups, the icons that fit the
// orientation's name on top, then the set narrowed by the search and the
// group, group by group. Each icon is drawn as takers see it, on the
// orientation's colour; one another orientation has is marked.
export const IconPicker = ({
  name,
  color,
  value,
  usedIcons = [],
  onChange,
}: IconPickerProps) => {
  const { t } = useLingui();
  const view = useIconPickerView(name);
  const tiles = { color, value, usedIcons, onChoose: onChange };

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <SearchField
        label={t`Szukaj ikony`}
        value={view.search}
        onChange={view.setSearch}
      />
      <FilterChips
        label={t`Grupa ikon`}
        chips={view.groups}
        value={view.group}
        onChange={view.setGroup}
      />
      <IconSuggestions name={name} icons={view.suggested} {...tiles} />
      <IconResults search={view.search} icons={view.shown} {...tiles} />
    </div>
  );
};
