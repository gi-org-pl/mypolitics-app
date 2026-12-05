import { lazy, Suspense } from "react";

import { AuthDialogContext } from "@/utils/auth/authDialogContext";

import type { AuthDialogProviderProps } from "./AuthDialogProvider.types";
import { loadAuthDialog } from "./utils/loadAuthDialog";
import { useAuthRequest } from "./utils/useAuthRequest";

// Loaded the first time it is needed (`loadAuthDialog`).
const AuthDialog = lazy(loadAuthDialog);

// Lets any part of the app ask for an account before an action, with
// useRequireAuth, and shows the auth dialog when one is needed. The root of
// the app puts it inside AuthSessionProvider, around every page.
//
// The action runs once the session turns signed in, so the dialog has nothing
// to do on a sign-in itself. The dialog, with the whole sign-in flow, is
// downloaded when it is first asked for: until then nothing stands in for it.
export const AuthDialogProvider = ({ children }: AuthDialogProviderProps) => {
  const { request, requireAuth, cancel } = useAuthRequest();

  return (
    <AuthDialogContext value={requireAuth}>
      {children}
      {request && (
        <Suspense fallback={null}>
          <AuthDialog intent={request.intent} onClose={cancel} />
        </Suspense>
      )}
    </AuthDialogContext>
  );
};
