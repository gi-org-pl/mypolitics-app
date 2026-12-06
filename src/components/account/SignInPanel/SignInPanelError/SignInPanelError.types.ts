import type { SignInError } from "@/types/auth";

export interface SignInPanelErrorProps {
  error: SignInError;
  isResending?: boolean; // a new confirmation link is on its way
  onResend?: () => void; // for an address not confirmed yet
}
