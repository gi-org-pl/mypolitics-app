import type { AuthTextFieldProps } from "../AuthTextField/AuthTextField.types";

export interface PasswordFieldProps
  extends Omit<
    AuthTextFieldProps,
    "type" | "rightSlot" | "autoComplete" | "autoCapitalize" | "spellCheck"
  > {
  // A password being set (registration, reset), not the current one: the
  // browser offers to make one up instead of filling the saved one.
  isNew?: boolean;
}
