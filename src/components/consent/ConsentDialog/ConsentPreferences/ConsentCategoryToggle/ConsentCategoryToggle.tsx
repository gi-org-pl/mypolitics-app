import { Switch } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import type { ConsentCategoryToggleProps } from "./ConsentCategoryToggle.types";

// One category, as the legacy app showed a script: its name in bold with
// the switch beside it, then what it is for and the third-party tools it
// lets in, when it lets any in.
export const ConsentCategoryToggle = ({
  id,
  label,
  description,
  scripts,
  isRequired,
  isOn,
  onChange,
}: ConsentCategoryToggleProps) => {
  const { i18n } = useLingui();
  const switchId = useId();
  const descriptionId = useId();

  return (
    <div data-category={id} className="flex flex-col gap-2 text-[0.8rem]">
      <div className="flex w-full max-w-60 items-center justify-between gap-4">
        <label htmlFor={switchId} className="text-base font-bold">
          {i18n._(label)}
        </label>
        <Switch
          id={switchId}
          checked={isOn}
          disabled={isRequired}
          aria-describedby={descriptionId}
          onCheckedChange={onChange}
        />
      </div>
      <p id={descriptionId}>
        {i18n._(description)}
        {scripts.length > 0 && (
          <>
            {" "}
            <Trans>Narzędzia:</Trans> {scripts.join(", ")}.
          </>
        )}
      </p>
    </div>
  );
};
