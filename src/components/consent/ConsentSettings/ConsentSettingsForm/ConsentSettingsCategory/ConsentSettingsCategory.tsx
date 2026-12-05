import { Checkbox } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import type { ConsentSettingsCategoryProps } from "./ConsentSettingsCategory.types";

// One category: its switch with its name, what it is for in plain words,
// and the third-party scripts it lets in, when it lets any in.
export const ConsentSettingsCategory = ({
  id,
  label,
  description,
  scripts,
  isRequired,
  isOn,
  onChange,
}: ConsentSettingsCategoryProps) => {
  const { i18n } = useLingui();
  const inputId = useId();
  const descriptionId = useId();

  return (
    <li
      data-category={id}
      className="flex flex-col gap-1 rounded-2xl bg-gi-light-gray p-4"
    >
      <Checkbox
        id={inputId}
        label={i18n._(label)}
        checked={isOn}
        disabled={isRequired}
        aria-describedby={descriptionId}
        onCheckedChange={(isChecked) => onChange(isChecked === true)}
      />
      <p id={descriptionId} className="text-sm leading-normal">
        {i18n._(description)}
        {scripts.length > 0 && (
          <>
            {" "}
            <Trans>Narzędzia:</Trans> {scripts.join(", ")}.
          </>
        )}
      </p>
    </li>
  );
};
