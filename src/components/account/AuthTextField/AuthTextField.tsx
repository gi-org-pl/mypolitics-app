import { useId } from "react";
import {
  BOX_CLASS_NAME,
  ERROR_CLASS_NAME,
  INPUT_CLASS_NAME,
  LABEL_CLASS_NAME,
} from "./AuthTextField.constants";
import type { AuthTextFieldProps } from "./AuthTextField.types";

// A labelled text field of the account forms, in the look of the app's text
// fields (Athena's Input with TEXT_FIELD_CLASS_NAME): the label above, a
// white box with a hairline border, and what is wrong under it in red.
//
// It is its own input, not Athena's: Athena draws a copy of the value as
// plain text over the field while it is not focused, which would show a
// password. The message is tied to the input, so a screen reader reads it
// with the field.
export const AuthTextField = ({
  label,
  error,
  rightSlot,
  inputRef,
  onValueChange,
  ...inputProps
}: AuthTextFieldProps) => {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={LABEL_CLASS_NAME}>
        {label}
      </label>
      <div
        className={`${BOX_CLASS_NAME} ${error ? "border-gi-red" : "border-gi-dark-ash hover:border-gi-primary/33"}`}
      >
        <input
          {...inputProps}
          ref={inputRef}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={INPUT_CLASS_NAME}
          onChange={(event) => onValueChange(event.target.value)}
        />
        {rightSlot}
      </div>
      {error && (
        <p id={errorId} className={ERROR_CLASS_NAME}>
          {error}
        </p>
      )}
    </div>
  );
};
