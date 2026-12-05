import { lazy, Suspense, useCallback, useState } from "react";

import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { AuthDialogContext } from "@/utils/auth/authDialogContext";

import type { AuthDialogProviderProps } from "./AuthDialogProvider.types";
import { loadAuthDialog } from "./utils/loadAuthDialog";
import { useAuthRequest } from "./utils/useAuthRequest";

// The dialog, downloaded the first time it is needed (`loadAuthDialog`).
// `lazy` keeps what its download ended with, a failure too, so a failed one
// is replaced by a fresh `lazy` that downloads again.
const createAuthDialog = () => lazy(loadAuthDialog);

// Lets any part of the app ask for an account before an action, with
// useRequireAuth, and shows the auth dialog when one is needed. The root of
// the app puts it inside AuthSessionProvider, around every page.
//
// The action runs once the session turns signed in, so the dialog has nothing
// to do on a sign-in itself. The dialog, with the whole sign-in flow, is
// downloaded when it is first asked for: until then nothing stands in for it.
// When the download fails - offline, or a new release removed the file - the
// request is cancelled and the page stays as it was, instead of the error
// screen taking its place; the next request downloads the dialog again.
export const AuthDialogProvider = ({ children }: AuthDialogProviderProps) => {
  const { request, requireAuth, cancel } = useAuthRequest();
  const [AuthDialog, setAuthDialog] = useState(createAuthDialog);
  const handleLoadError = useCallback(() => {
    setAuthDialog(createAuthDialog);
    cancel();
  }, [cancel]);

  return (
    <AuthDialogContext value={requireAuth}>
      {children}
      {request && (
        <ErrorBoundary onError={handleLoadError}>
          <Suspense fallback={null}>
            <AuthDialog intent={request.intent} onClose={cancel} />
          </Suspense>
        </ErrorBoundary>
      )}
    </AuthDialogContext>
  );
};
