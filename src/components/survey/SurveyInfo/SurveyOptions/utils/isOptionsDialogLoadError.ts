import { OPTIONS_DIALOG_LOAD_ERROR } from "../SurveyOptions.constants";

// Whether an error is a failed download of the dialog (`loadOptionsDialog`),
// not an error inside it.
export const isOptionsDialogLoadError = (error: unknown): boolean =>
  error instanceof Error && error.message === OPTIONS_DIALOG_LOAD_ERROR;
