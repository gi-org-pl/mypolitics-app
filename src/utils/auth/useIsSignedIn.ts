import { useContext } from "react";

import { AuthSessionContext } from "./authSessionContext";

// Whether somebody is signed in. Outside AuthSessionProvider (a component
// rendered alone) nobody is.
export const useIsSignedIn = (): boolean =>
  useContext(AuthSessionContext)?.session.status === "signed-in";
