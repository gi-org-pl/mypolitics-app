import { Trans } from "@lingui/react/macro";

import type { OrientationFormFieldProps } from "./OrientationFormField.types";

// One field of the orientation form: its label in medium 14 px, "opcjonalnie"
// beside it in a lighter tone where the field may stay empty, and the control
// 6 px under it.
export const OrientationFormField = ({
  label,
  htmlFor,
  labelId,
  isOptional = false,
  children,
}: OrientationFormFieldProps) => (
  <div className="flex w-full flex-col gap-1.5">
    <label
      id={labelId}
      htmlFor={htmlFor}
      className="flex items-baseline gap-1.5 text-sm leading-5 font-medium text-gi-primary"
    >
      {label}
      {isOptional && " "}
      {isOptional && (
        <span className="font-normal text-gi-primary/50">
          <Trans>opcjonalnie</Trans>
        </span>
      )}
    </label>
    {children}
  </div>
);
