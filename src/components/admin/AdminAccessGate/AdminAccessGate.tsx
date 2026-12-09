import { Navigate } from "react-router";

import { AdminLoadError } from "../AdminLoadError/AdminLoadError";
import { AdminAccessDenied } from "./AdminAccessDenied/AdminAccessDenied";
import type { AdminAccessGateProps } from "./AdminAccessGate.types";
import { AdminGoogleRequired } from "./AdminGoogleRequired/AdminGoogleRequired";

// What stands in front of the panel: nothing while the session is read, the
// sign-in page without one, a refusal without the admin or the reviewer
// role, a Google sign-in for a moderator signed in with a password, a retry
// when the session cannot be read - and the panel itself only for an admin
// or a reviewer with Google.
export const AdminAccessGate = ({
  access,
  signInPath,
  isGoogleWaiting,
  onGoogleSignIn,
  onRetry,
  children,
}: AdminAccessGateProps) => {
  switch (access.status) {
    case "loading":
      return null;
    case "signed-out":
      return <Navigate to={signInPath} replace />;
    case "forbidden":
      return <AdminAccessDenied />;
    case "google-required":
      return (
        <AdminGoogleRequired
          isWaiting={isGoogleWaiting}
          onContinue={onGoogleSignIn}
        />
      );
    case "failed":
      return <AdminLoadError onRetry={onRetry} />;
    default:
      return children;
  }
};
