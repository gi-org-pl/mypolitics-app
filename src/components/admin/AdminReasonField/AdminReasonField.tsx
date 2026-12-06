import { TextArea } from "@gi-org-pl/athena";

import { ADMIN_REASON_MAX_LENGTH } from "@/constants/admin";

import type { AdminReasonFieldProps } from "./AdminReasonField.types";

// The reason a step of the panel is sent with: the API keeps it in the
// history (and, for a quiz sent back, shows it to the author), at most 500
// characters, counted under the field. Athena does not tie its label to
// the field, so the field is named by itself too.
export const AdminReasonField = ({
  label,
  value,
  onChange,
  isDisabled = false,
}: AdminReasonFieldProps) => (
  <TextArea
    label={label}
    aria-label={label}
    value={value}
    onChange={(next) => onChange(next.slice(0, ADMIN_REASON_MAX_LENGTH))}
    characterLimit={ADMIN_REASON_MAX_LENGTH}
    disabled={isDisabled}
    isRequired
    className="h-28 w-full"
  />
);
