import type { SettingsFieldProps } from "./SettingsField.types";

// One field of a module's settings: its label in medium 14 px, the control
// 6 px under it, then a line of hint in 12 px - or, while the value typed is
// refused, what is wrong with it, in red.
export const SettingsField = ({
  label,
  htmlFor,
  labelId,
  hint,
  error,
  children,
}: SettingsFieldProps) => (
  <div className="flex w-full flex-col gap-1.5">
    <label
      id={labelId}
      htmlFor={htmlFor}
      className="text-sm leading-5 font-medium text-gi-primary"
    >
      {label}
    </label>
    {children}
    {error ? (
      <p role="alert" className="text-sm leading-4.5 text-gi-red">
        {error}
      </p>
    ) : (
      hint && <p className="text-xs leading-4 text-gi-primary/60">{hint}</p>
    )}
  </div>
);
