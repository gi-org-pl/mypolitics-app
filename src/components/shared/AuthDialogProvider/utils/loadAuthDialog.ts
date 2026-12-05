// The dialog and the sign-in flow inside it, as a chunk of their own: a page
// downloads them only when it first asks for an account, not on every visit.
export const loadAuthDialog = () =>
  import("../AuthDialog/AuthDialog").then(({ AuthDialog }) => ({
    default: AuthDialog,
  }));
