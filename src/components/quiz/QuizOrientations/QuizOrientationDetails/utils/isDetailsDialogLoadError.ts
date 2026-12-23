import { DETAILS_DIALOG_LOAD_ERROR } from "../QuizOrientationDetails.constants";

// Whether an error is a failed download of the dialog (`loadDetailsDialog`),
// not an error inside it.
export const isDetailsDialogLoadError = (error: unknown): boolean =>
  error instanceof Error && error.message === DETAILS_DIALOG_LOAD_ERROR;
