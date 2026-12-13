import { useLingui } from "@lingui/react/macro";

import { IconTiles } from "../IconTiles/IconTiles";
import { IconGroup } from "./IconGroup/IconGroup";
import type { IconResultsProps } from "./IconResults.types";
import { toIconGroups } from "./utils/toIconGroups";

// The icons left by the search and the group, in a box that scrolls past
// about six rows: each group under its name when they are of several, or a
// line saying that nothing matches the search.
export const IconResults = ({ search, icons, ...tiles }: IconResultsProps) => {
  const { t, i18n } = useLingui();
  const searched = search.trim();
  const groups = toIconGroups(icons);

  if (groups.length === 0) {
    return (
      <p className="text-sm leading-4.5 text-gi-primary/70">
        {t`Żadna ikona nie pasuje do „${searched}”.`}
      </p>
    );
  }

  return (
    <div
      role="group"
      aria-label={t`Ikony`}
      className="flex max-h-90 flex-col gap-4 overflow-y-auto overscroll-contain p-0.5"
    >
      {groups.length === 1 ? (
        <IconTiles icons={groups[0].icons} {...tiles} />
      ) : (
        groups.map(({ group, label, icons: groupIcons }) => (
          <IconGroup
            key={group}
            label={i18n._(label)}
            icons={groupIcons}
            {...tiles}
          />
        ))
      )}
    </div>
  );
};
