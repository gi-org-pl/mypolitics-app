import { Trans } from "@lingui/react/macro";
import { useId } from "react";

import { START_MODES } from "../EditorStart.constants";
import { StartModeCard } from "./StartModeCard/StartModeCard";
import type { StartModeChoiceProps } from "./StartModeChoice.types";

// The ways to start as cards, one of which is chosen: a group of radios, so
// the arrow keys move between them. Two to a row on a computer, stacked on a
// phone.
export const StartModeChoice = ({ mode, onChange }: StartModeChoiceProps) => {
  const groupName = useId();

  return (
    <fieldset className="grid gap-3 md:grid-cols-2">
      <legend className="sr-only">
        <Trans>Jak chcesz zacząć?</Trans>
      </legend>
      {START_MODES.map((each) => (
        <StartModeCard
          key={each}
          mode={each}
          groupName={groupName}
          isChecked={each === mode}
          onSelect={() => onChange(each)}
        />
      ))}
    </fieldset>
  );
};
