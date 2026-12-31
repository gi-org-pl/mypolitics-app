import { Switch } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import type { ConsentCategoryToggleProps } from "./ConsentCategoryToggle.types";

// One script: its name in bold with the switch at the end of the row, then
// what it is used for.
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
      <div className="flex items-center justify-between gap-4">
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
