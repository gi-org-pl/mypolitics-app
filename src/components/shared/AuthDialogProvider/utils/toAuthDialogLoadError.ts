import { AUTH_DIALOG_LOAD_ERROR } from "../AuthDialogProvider.constants";

// The error a failed download of the auth dialog ends with, the failure of
// the download kept as its cause.
export const toAuthDialogLoadError = (cause: unknown): Error =>
  new Error(AUTH_DIALOG_LOAD_ERROR, { cause });
