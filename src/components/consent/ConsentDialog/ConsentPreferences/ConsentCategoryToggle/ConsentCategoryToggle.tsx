import { Switch } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import type { ConsentCategoryToggleProps } from "./ConsentCategoryToggle.types";

// One script, as the legacy app showed it: its name in bold with the switch
// beside it, then what it is used for.
export const ConsentCategoryToggle = ({
  id,
  name,
  description,
  isOn,
  onChange,
}: ConsentCategoryToggleProps) => {
  const { i18n } = useLingui();
  const switchId = useId();
  const descriptionId = useId();

  return (
    <div data-script={id} className="flex flex-col gap-2 leading-[1.3]">
      <div className="flex w-full max-w-60 items-center justify-between gap-4">
        <label
          htmlFor={switchId}
          className="cursor-pointer text-base leading-[1.3] font-bold"
        >
          {name}
        </label>
        <Switch
          id={switchId}
          checked={isOn}
          aria-describedby={descriptionId}
          onCheckedChange={onChange}
        />
      </div>
      <p id={descriptionId}>{i18n._(description)}</p>
    </div>
  );
};
