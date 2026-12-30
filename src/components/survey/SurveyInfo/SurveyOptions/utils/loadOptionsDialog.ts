import { OPTIONS_DIALOG_LOAD_ERROR } from "../SurveyOptions.constants";

// The dialog of the options as a chunk of its own: most quizzes are finished
// without it. A failed download ends with an error of its own, told apart
// from an error inside the dialog.
export const loadOptionsDialog = () =>
  import("../SurveyOptionsDialog/SurveyOptionsDialog").then(
    ({ SurveyOptionsDialog }) => ({ default: SurveyOptionsDialog }),
    (cause: unknown) => {
      throw new Error(OPTIONS_DIALOG_LOAD_ERROR, { cause });
    },
  );
