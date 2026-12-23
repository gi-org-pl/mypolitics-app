import { DETAILS_DIALOG_LOAD_ERROR } from "../QuizOrientationDetails.constants";

// The dialog of an orientation as a chunk of its own: the page downloads it
// when an orientation is first opened, not on every visit. A failed download
// ends with an error of its own, told apart from an error inside the dialog.
export const loadDetailsDialog = () =>
  import(
    "@/components/shared/OrientationDetailsDialog/OrientationDetailsDialog"
  ).then(
    ({ OrientationDetailsDialog }) => ({ default: OrientationDetailsDialog }),
    (cause: unknown) => {
      throw new Error(DETAILS_DIALOG_LOAD_ERROR, { cause });
    },
  );
