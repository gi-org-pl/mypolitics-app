import { useContext } from "react";

import { AuthSessionContext } from "./authSessionContext";
import { hasAdminSession } from "./hasAdminSession";

// Whether a creator is signed in: a session that does not act as an admin.
// Outside AuthSessionProvider (a component rendered alone) nobody is.
export const useIsCreatorSession = (): boolean => {
  const session = useContext(AuthSessionContext)?.session;

  return session?.status === "signed-in" && !hasAdminSession(session.account);
};
