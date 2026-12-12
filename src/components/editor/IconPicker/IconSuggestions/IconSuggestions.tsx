import { useLingui } from "@lingui/react/macro";

import { IconTiles } from "../IconTiles/IconTiles";
import type { IconSuggestionsProps } from "./IconSuggestions.types";

// The icons that fit the orientation's name, under a heading naming it;
// nothing when none fits.
export const IconSuggestions = ({
  name,
  icons,
  ...tiles
}: IconSuggestionsProps) => {
  const { t } = useLingui();

  if (icons.length === 0) return null;

  return (
    <div
      role="group"
      aria-label={t`Pasujące do nazwy „${name}”`}
      className="flex flex-col gap-2"
    >
      <span className="text-sm leading-4.5 font-bold text-gi-primary/70">
        {t`Pasujące do nazwy „${name}”`}
      </span>
      <IconTiles icons={icons} {...tiles} />
    </div>
  );
};
