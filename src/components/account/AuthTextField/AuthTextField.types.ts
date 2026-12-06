import type { InputHTMLAttributes, ReactNode, Ref } from "react";

export interface AuthTextFieldProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "id" | "onChange" | "className" | "aria-invalid" | "aria-describedby"
  > {
  label: string;
  value: string;
  error?: string; // what is wrong, under the field; the box turns red
  rightSlot?: ReactNode; // a button inside the box, at its end
  inputRef?: Ref<HTMLInputElement>; // to move focus to the field
  onValueChange: (value: string) => void;
}
