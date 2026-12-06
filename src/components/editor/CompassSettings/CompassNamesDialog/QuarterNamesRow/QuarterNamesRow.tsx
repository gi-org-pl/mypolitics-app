import { Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { EDITOR_INPUT_CLASS_NAME } from "@/constants/editor";

import type { QuarterNamesRowProps } from "./QuarterNamesRow.types";

// The names of one corner of the map: a dot in its colour and its name, then
// the full name and the shorter one for a narrow card - side by side on a
// computer, the short one narrower, one under the other on a phone.
export const QuarterNamesRow = ({
  heading,
  color,
  name,
  shortName,
  onNameChange,
  onShortNameChange,
  onFocus,
}: QuarterNamesRowProps) => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <div
      role="group"
      aria-labelledby={headingId}
      onFocus={onFocus}
      className="flex flex-col gap-1.5"
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden
          className="size-3 shrink-0 rounded-full forced-colors:border forced-colors:border-[CanvasText]"
          style={{ backgroundColor: color }}
        />
        <span
          id={headingId}
          className="text-sm leading-5 font-medium text-gi-primary"
        >
          {heading}
        </span>
      </div>
      <div className="flex flex-col gap-2 ps-5 sm:flex-row">
        <div className="min-w-0 flex-1">
          <Input
            aria-label={t`${heading}: pełna nazwa`}
            value={name}
            placeholder={t`Pełna nazwa`}
            className={EDITOR_INPUT_CLASS_NAME}
            onChange={onNameChange}
          />
        </div>
        <div className="min-w-0 sm:w-32">
          <Input
            aria-label={t`${heading}: krótka nazwa`}
            value={shortName}
            placeholder={t`Krótka`}
            className={EDITOR_INPUT_CLASS_NAME}
            onChange={onShortNameChange}
          />
        </div>
      </div>
    </div>
  );
};
