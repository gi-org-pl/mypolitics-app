import { AUTH_DIALOG_LOAD_ERROR } from "../AuthDialogProvider.constants";

// Whether an error is a failed download of the auth dialog
// (`toAuthDialogLoadError`), not an error inside the dialog.
export const isAuthDialogLoadError = (error: unknown): boolean =>
  error instanceof Error && error.message === AUTH_DIALOG_LOAD_ERROR;
