import type { ReactNode } from "react";

import type { AdminAccess } from "@/types/admin";

export interface AdminAccessGateProps {
  access: AdminAccess;
  signInPath: string; // where a person without a session signs in
  isGoogleWaiting?: boolean; // the page is on its way to Google
  onGoogleSignIn: () => void;
  onRetry: () => void; // read the session again
  children: ReactNode; // the panel
}
