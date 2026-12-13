import { useLingui } from "@lingui/react/macro";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { PartyTileProps } from "./PartyTile.types";

// One party to choose, drawn as takers will see it: its logo on its own
// colour, inside a ring that is dark for the chosen one - as the tiles of
// the icon picker. A party another orientation has is faded, and its name
// says so.
export const PartyTile = ({
  party,
  isChosen,
  isUsed,
  onChoose,
}: PartyTileProps) => {
  const { t } = useLingui();
  const label = party.name;

  return (
    <button
      type="button"
      aria-pressed={isChosen}
      aria-label={isUsed ? t`${label} (ma ją inna orientacja)` : label}
      title={label}
      onClick={() => onChoose(party)}
      className={`flex size-11 shrink-0 cursor-pointer rounded-full border-2 p-0.5 ${isChosen ? "border-gi-primary" : "border-transparent hover:border-gi-dark-ash"} ${isUsed && !isChosen ? "opacity-40" : ""} ${FOCUS_CLASS_NAME}`}
    >
      <OrientationAvatar
        imageUrl={party.url}
        color={party.background}
        size="fill"
        isLazy
      />
    </button>
  );
};
