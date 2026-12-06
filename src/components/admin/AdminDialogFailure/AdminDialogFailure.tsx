import type { AdminDialogFailureProps } from "./AdminDialogFailure.types";

// Why the last try of a step failed, inside its dialog, announced when it
// appears.
export const AdminDialogFailure = ({ text }: AdminDialogFailureProps) => (
  <p role="alert" className="text-sm leading-5 text-gi-red">
    {text}
  </p>
);
