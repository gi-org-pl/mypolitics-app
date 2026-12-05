import { toAuthDialogLoadError } from "./toAuthDialogLoadError";

// The dialog and the sign-in flow inside it, as a chunk of their own: a page
// downloads them only when it first asks for an account, not on every visit.
// A failed download ends with an error of its own (`toAuthDialogLoadError`),
// so that it is told apart from an error inside the dialog.
export const loadAuthDialog = () =>
  import("../AuthDialog/AuthDialog").then(
    ({ AuthDialog }) => ({ default: AuthDialog }),
    (cause: unknown) => {
      throw toAuthDialogLoadError(cause);
    },
  );
