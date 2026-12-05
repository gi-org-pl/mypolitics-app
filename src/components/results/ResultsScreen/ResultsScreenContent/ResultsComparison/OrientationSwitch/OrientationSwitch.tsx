import { useLingui } from "@lingui/react/macro";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import type { OrientationSwitchProps } from "./OrientationSwitch.types";
import { SwitchChip } from "./SwitchChip/SwitchChip";
import { getSwitchChoices } from "./utils/getSwitchChoices";

// The quick switch of a comparison with an orientation: the orientation
// compared now, outlined, the closest others of its type with the agreement
// each would give - one press compares with it instead - and "Wszystkie",
// back to the picker.
export const OrientationSwitch = ({
  choices,
  currentId,
  onSwitch,
  onShowAll,
}: OrientationSwitchProps) => {
  const { t } = useLingui();
  const switchChoices = getSwitchChoices(choices, currentId);

  if (!switchChoices) return null;

  return (
    <nav
      aria-label={t`Inne orientacje`}
      className="flex min-w-0 flex-wrap gap-2"
    >
      <SwitchChip
        choice={switchChoices.current}
        isCurrent
        onSwitch={onSwitch}
      />
      {switchChoices.others.map((choice) => (
        <SwitchChip
          key={choice.orientation.id}
          choice={choice}
          onSwitch={onSwitch}
        />
      ))}
      <button
        type="button"
        className={`h-8 cursor-pointer rounded-full bg-gi-dark-ash px-4 text-base font-bold text-gi-primary hover:bg-gi-ash-hover ${FOCUS_CLASS_NAME}`}
        onClick={onShowAll}
      >
        {t`Wszystkie`}
      </button>
    </nav>
  );
};
